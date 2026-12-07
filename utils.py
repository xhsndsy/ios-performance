import os

import config


# 读取一列性能数据，文件格式：值, 时间戳（毫秒）
def _readSeries(path, cast=int):
    series = []
    if not os.path.exists(path):
        return series
    with open(path, 'r') as f:
        for line in f:
            tmpstr = line.strip()
            if not tmpstr:
                continue
            value, timestamp = tmpstr.split(', ')
            series.append([int(float(timestamp)), cast(float(value))])
    return series


# 获取性能测试数据
def getPerfData(path):
    cpu_data = _readSeries(path + '/cpu.txt')
    gpu_data = _readSeries(path + '/gpu.txt')
    fps_data = _readSeries(path + '/fps.txt')
    memory_data = _readSeries(path + '/memory.txt')
    # 电池温度，单位摄氏度
    temperature_data = _readSeries(path + '/temperature.txt', cast=float)

    return cpu_data, gpu_data, fps_data, memory_data, temperature_data


# 获取包名切片创建文件夹
def getPackageName():
    pak_name = config.PackageName
    pak_list = pak_name.split('.')

    return pak_list[-1]
