import time
import re
import subprocess
import sys
import threading
import requests
import tidevice
from tidevice._perf import DataType
import pandas as pd
import matplotlib.pyplot as plt
import os
import config
from utils import getPackageName

# 获取包名的新建文件夹



packname = getPackageName()

if packname not in os.listdir('./static'):
    os.mkdir('./static/' + packname)


file = open('./static/'+ packname +'/cpu.txt', 'w', encoding='utf-8')
file.close()
file = open('./static/'+ packname +'/fps.txt', 'w', encoding='utf-8')
file.close()
file = open('./static/'+ packname +'/gpu.txt', 'w', encoding='utf-8')
file.close()
file = open('./static/'+ packname +'/memory.txt', 'w', encoding='utf-8')
file.close()
file = open('./static/'+ packname +'/temperature.txt', 'w', encoding='utf-8')
file.close()

t = tidevice.Device()
perf = tidevice.Performance(t, [DataType.CPU, DataType.MEMORY, DataType.FPS, DataType.GPU])
#  tidevice version <= 0.4.16:
#  perf = tidevice.Performance(t)

cpu_list = []
memory_list = []
gpu_list = []
fps_list = []
network_list = []

memoryData = []
memoryTime = []
fpsData = []
fpsTime = []
gpuData = []
gpuTime = []
cpuData = []
cpuTime = []
networkData = []
networkTime = []


# 将dict数据存储到字典里
def getList(getdata:list ,outdata:list, datetime, value='value'):
    for res in getdata:
        outdata.append(res[value])
        datetime.append(res['timestamp'])


# 时间戳格式化为时间
def exTimestamp(timestamp:list) -> list:
    res = []
    for tm in timestamp:
        localtime = time.localtime(tm/1000)
        otherStyleTime = time.strftime("%H:%M:%S", localtime)
        res.append(otherStyleTime)
    return res


# 把抓取到的性能数据写入文件
def writePerfData(path, data:dict, value='value'):
    with open(path, mode='a') as filename:
        filename.write("%s, %s"%(data[value], data['timestamp']))
        filename.write('\n')


# pyidevice 可执行文件路径（优先使用当前虚拟环境里的）
PYIDEVICE = os.path.join(os.path.dirname(sys.executable), 'pyidevice.exe')
if not os.path.exists(PYIDEVICE):
    PYIDEVICE = 'pyidevice'


# 定时通过 py-ios-device 读取电池温度并写入文件
def collectTemperature(stop_event, interval=2):
    path = './static/' + packname + '/temperature.txt'
    while not stop_event.is_set():
        try:
            out = subprocess.run([PYIDEVICE, 'battery'], capture_output=True, text=True, timeout=15)
            match = re.search(r'temperature=(-?\d+)', out.stdout + out.stderr)
            if match:
                # 原始值为 0.01℃，换算成摄氏度
                value = round(int(match.group(1)) / 100, 2)
                with open(path, 'a') as f:
                    f.write("%s, %s" % (value, int(time.time() * 1000)))
                    f.write('\n')
            else:
                print('temperature not found:', out.stdout, out.stderr)
        except Exception as e:
            print('collect temperature failed:', e)
        stop_event.wait(interval)


# python连接远程服务器，发送文件
def uploadData(url, file_path):
    data = {'file': open(file_path, 'rb')}
    response = requests.post(url, files=data)
    print(response.status_code)


# 性能数据的回调获取
def callback(_type: tidevice.DataType, value: dict):
    print(_type.value, value)
    if _type.value == 'memory':
        memory_list.append(value)
        writePerfData('./static/'+ packname +'/memory.txt', value)
    if _type.value == "cpu":
        cpu_list.append(value)
        writePerfData('./static/'+ packname +'/cpu.txt', value, value='sys_value')
    if _type.value == "fps":
        fps_list.append(value)
        writePerfData('./static/'+ packname +'/fps.txt', value)
    if _type.value == "gpu":
        gpu_list.append(value)
        writePerfData('./static/'+ packname +'/gpu.txt', value)


# 在这里修改需要跑的包名以及性能数据
stopTempEvent = threading.Event()
tempThread = threading.Thread(target=collectTemperature, args=(stopTempEvent,), daemon=True)
tempThread.start()

perf.start(config.PackageName, callback=callback)
time.sleep(config.perfTime)
perf.stop()

stopTempEvent.set()
tempThread.join(timeout=20)


print(memory_list, cpu_list, fps_list, gpu_list)
# 格式化写入文件
getList(memory_list, memoryData, memoryTime)
getList(cpu_list, cpuData, cpuTime, 'sys_value')
getList(gpu_list, gpuData, gpuTime)
getList(fps_list, fpsData, fpsTime)

# # 将性能测试数据发送至服务器
# url = 'http://xhsndsy.top/upload'
# for path in os.listdir('./static'):
#     file_path = './static/' + path
#     uploadData(url, file_path)
#

#se
# print(cpuData)
# print(gpuData)
# print(fpsData)
# print(memoryData)

colors = ['red', 'green', 'blue', 'yellow']
line_style = ['-', '-', '-', '-']
y_labels = ["cpu Usage", "gpu Sys", "fps", "memory Usage"]


# 画图
y_data = [cpuData, gpuData, fpsData, memoryData]
x_data = [exTimestamp(cpuTime), exTimestamp(gpuTime), exTimestamp(fpsTime), exTimestamp(memoryTime)]
for i in range(4):
    fig, axs = plt.subplots(nrows=1, ncols=1, figsize=(20, 12), dpi=100)
    axs.plot(x_data[i], y_data[i], c=colors[i], label=y_labels[i], linestyle=line_style[i])
    # axs.scatter(x_data[i], y_data[i], c=colors[i])
    axs.legend(loc='best')
    axs.set_yticks(range(0, 130, 5))
    # axs.grid(True, linestyle='--', alpha=0.5)
    axs.set_xlabel("time", fontdict={'size': 16})
    axs.set_ylabel(y_labels[i], fontdict={'size': 16}, rotation=0)
    axs.set_title("performance".format(y_labels[i]), fontdict={'size': 20})
    fig.autofmt_xdate()

    plt.savefig(y_labels[i]+".png",dpi=300)
    # plt.show()

