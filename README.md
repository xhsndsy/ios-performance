# iOS 客户端性能测试工具

在 Windows 上对 iOS 应用（游戏）进行性能采集，无需 Mac。采集 CPU、GPU、FPS、内存和电池温度，自动生成趋势图，也可以通过 Web 页面查看动态结果。

基于 [tidevice](https://github.com/alibaba/tidevice) 获取性能数据，[py-ios-device](https://github.com/YueChen-C/py-ios-device) 读取电池温度。

## 功能

- 采集系统 CPU（全核合计，可能超过 100%）、GPU、FPS、内存（MB）
- 定时读取电池温度（摄氏度）
- 采集结束后在仓库根目录生成 4 张 PNG：`cpu Usage.png`、`gpu Sys.png`、`fps.png`、`memory Usage.png`
- Flask Web 页面展示折线图（flot，本地时间轴）

![效果图](img.png)

## 环境要求

- Windows 10/11
- Python 3.7+（本项目在 3.11 验证）
- 已安装 iTunes 或 Apple Mobile Device 驱动，iOS 设备已连接并「信任此电脑」
- iOS 17+ 设备如读不到数据，需按 tidevice / py-ios-device 文档先建立 tunnel

## 安装

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

> `requirements.txt` 中固定了 `py-ios-device==2.4.22` 和 `pyOpenSSL==22.1.0`。新版 pyOpenSSL 移除了 `X509Req`，与 py-ios-device 不兼容，混装会导致 `pyidevice` 启动时报 ImportError。

## 配置

编辑 [config.py](config.py)：

```python
# 包名
PackageName = 'com.snk.warriors'
# 性能测试时长，单位：秒
perfTime = 30
```

采集数据会写入 `static/<包名最后一段>/` 目录，例如 `com.snk.warriors` 对应 `static/warriors/`。

## 使用

### 1. 采集数据

```bash
python main.py
```

- `perfTime` 秒后自动停止，生成 4 张 PNG 到仓库根目录
- 同时在 `static/<项目名>/` 下生成 `cpu.txt`、`gpu.txt`、`fps.txt`、`memory.txt`、`temperature.txt`

### 2. 网页查看

```bash
python app.py
```

打开 <http://127.0.0.1:5000/>。

首屏图表默认为空（请求 `department=None`），点击左侧菜单加载对应项目的数据：

- 「侍魂晓-性能数据」→ `static/SamuraiShowdownNETFLIX/`
- 「warriors-性能数据」→ `static/warriors/`

仓库已带两份示例数据可直接查看。

### 3. 新增项目

采集后 `main.py` 会自动创建 `static/<项目名>/` 目录，但页面左侧菜单是写死的两个入口。要展示新项目：

1. 在 [templates/perf_show.html](templates/perf_show.html) 的 `#side-menu` 中加一个 `<a id="目录名" ...>`
2. 在 [hplus/js/demo/flot-demo.js](hplus/js/demo/flot-demo.js) 中参照现有 `#warriors` 的写法，增加对应的 `click` 处理并请求 `/perfdata?department=目录名`

## 数据格式

`static/<项目名>/*.txt` 每行一条采样：

```
值, 时间戳（毫秒）
```

例如：

```
92.545, 1686800648000
```

温度保留两位小数，其余指标取整。页面按时间戳绘制，缺失的指标文件会展示为空/占位。

## 温度说明

- 读取的是**电池温度**，不是 SoC 结温。非越狱设备拿不到芯片传感器温度，iOS 只对外暴露热等级（nominal / fair / serious / critical）
- `pyidevice battery` 返回的 `temperature` 原始值按 0.01℃ 换算；若不同机型数值明显异常，调整 [main.py](main.py) 中的除数
- 温度每 2 秒轮询一次，依赖 `pyidevice` 命令可用

## HTTP 接口

| 接口 | 说明 |
| --- | --- |
| `GET/POST /perfdata?department=<目录名>` | 返回 `cpu_data`、`gpu_data`、`fps_data`、`memory_data`、`temperature_data`，均为 `[时间戳, 值]` 数组 |
| `POST /upload` | 上传文件保存到 `static/` 目录 |

## 常见问题

- **页面没有样式**：确认服务是用最新代码启动的（`/hplus/*` 由 `app.py` 的路由提供），修改后需重启 Flask
- **图表没有数据**：首屏默认空，需点击左侧菜单；并确认 `static/<目录名>/` 下存在对应 txt 文件
- **时间轴显示本地时间**：页面会把 UTC 时间戳偏移为浏览器本地时间显示，刻度数量自动限制以避免重叠
- **温度图显示「暂无温度数据」**：`temperature.txt` 不存在或为空；旧数据没有温度属正常，重新采集即可
- **`pyidevice` 报错**：检查设备是否信任、iTunes 驱动是否安装、`pyOpenSSL` 版本是否被升级
