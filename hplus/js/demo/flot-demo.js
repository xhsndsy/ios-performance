// flot 0.7 的时间轴按 UTC 格式化刻度，这里把时间戳偏移成本地时间显示
function toLocalTime(data) {
    return (data || []).map(function (point) {
        return [point[0] - new Date(point[0]).getTimezoneOffset() * 60000, point[1]];
    });
}

// 控制时间轴刻度数量，避免窗口窄时标签重叠
function timeTicks(axis) {
    var span = axis.max - axis.min;
    var steps = [1000, 2000, 5000, 10000, 15000, 30000, 60000, 120000, 300000, 600000, 1800000, 3600000, 7200000, 21600000, 86400000];
    var step = steps[steps.length - 1];
    for (var i = 0; i < steps.length; i++) {
        if (span / steps[i] <= 4) {
            step = steps[i];
            break;
        }
    }
    var ticks = [];
    for (var t = Math.ceil(axis.min / step) * step; t <= axis.max; t += step) {
        ticks.push(t);
    }
    return ticks;
}

function plotSeries(selector, data, label, color, tooltipContent) {
    $.plot($(selector), [{
        data: data || [],
        label: label
    }], {
        xaxes: [{
            mode: 'time'
        }],
        yaxes: [{
            min: 0
        }],
        legend: {
            position: 'sw'
        },
        xaxis: {
            mode: "time",
            timeformat: "%H:%M:%S",
            ticks: timeTicks
        },
        colors: [color],
        grid: {
            color: "#999999",
            clickable: true,
            tickColor: "#D4D4D4",
            borderWidth: 0,
            hoverable: true
        },
        tooltip: true,
        tooltipOpts: {
            content: tooltipContent,
            xDateFormat: "%H:%M:%S"
        }
    });
}

function plotTemperature(temperatureData) {
    var $container = $("#flot-line-chart-temperature");
    if (!temperatureData || !temperatureData.length) {
        $container.html('<div class="text-center text-muted" style="padding:80px 0">暂无温度数据</div>');
        return;
    }
    plotSeries("#flot-line-chart-temperature", temperatureData, "temperature", "#e74c3c", "%s %x 为 %y ℃");
}

function drawCharts(msg) {
    var data = msg || {};
    plotSeries("#flot-line-chart-fps", toLocalTime(data.fps_data), "fps", "#1ab394", "%s %x 为 %y");
    plotSeries("#flot-line-chart-cpu", toLocalTime(data.cpu_data), "cpu", "#1ab394", "%s %x 为 %y");
    plotSeries("#flot-line-chart-gpu", toLocalTime(data.gpu_data), "gpu", "#1ab394", "%s %x 为 %y");
    plotSeries("#flot-line-chart-memory", toLocalTime(data.memory_data), "memory", "#1ab394", "%s %x 为 %y");
    plotTemperature(toLocalTime(data.temperature_data));
}

function loadDepartment(department) {
    $.ajax('/perfdata?department=' + encodeURIComponent(department), {
        dataType: 'json',
        success: drawCharts
    });
}

// 左侧菜单由服务端按 static 目录生成，先绑定点击，避免图表初始化异常影响菜单
$(document).on('click', '.dept-link', function () {
    loadDepartment(this.id);
});

// 先画空图占位；flot 在容器宽度为 0 时会抛错，不能让它中断后续绑定
try {
    drawCharts();
} catch (e) {
    console.warn('init charts failed:', e);
}
