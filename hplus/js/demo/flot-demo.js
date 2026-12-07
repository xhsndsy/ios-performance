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

function plotTemperature(temperatureData) {
    var $container = $("#flot-line-chart-temperature");
    if (!temperatureData || !temperatureData.length) {
        $container.html('<div class="text-center text-muted" style="padding:80px 0">暂无温度数据</div>');
        return;
    }
    $.plot($container, [{
        data: temperatureData || [],
        label: "temperature"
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
        colors: ["#e74c3c"],
        grid: {
            color: "#999999",
            clickable: true,
            tickColor: "#D4D4D4",
            borderWidth: 0,
            hoverable: true
        },
        tooltip: true,
        tooltipOpts: {
            content: "%s %x 为 %y ℃",
            xDateFormat: "%H:%M:%S"
        }
    });
}

var res = $.ajax('/perfdata?department=None',
    {
        dataType: 'json',
        success: function (msg) {
            var cpu_data = toLocalTime(msg.cpu_data)
            var fps_data = toLocalTime(msg.fps_data)
            var gpu_data = toLocalTime(msg.gpu_data)
            var memory_data = toLocalTime(msg.memory_data)
            var temperature_data = toLocalTime(msg.temperature_data)
                //Flot Multiple Axes Line Char
$(function() {





    function euroFormatter(v, axis) {
        return ""+v.toFixed(axis.tickDecimals);
    }


    function doPlot(position) {

        // console.log(res)
        // console.log(cpu_data)
        // console.log(fps_data)
        // console.log(gpu_data)
        // console.log(memory_data)

        $.plot($("#flot-line-chart-fps"), [{

            data: fps_data,
            label: "fps",
            yaxis: 3
        }], {
            xaxes: [{
                mode: 'time'
            }],
            yaxes: [{
                min: 0
            }, {
                // align if we are to the right
                alignTicksWithAxis: position === "right" ? 1 : null,
                position: position,
                tickFormatter: euroFormatter
            }],
            legend: {
                position: 'sw'
            },
            xaxis: {
                mode: "time",
                timeformat: "%H:%M:%S",
                ticks: timeTicks
            },
            colors: ["#1ab394"],
            grid: {
                color: "#999999",
                clickable: true,
                tickColor: "#D4D4D4",
                borderWidth:0,
                hoverable: true //IMPORTANT! this is needed for tooltip to work,

            },
            tooltip: true,
            tooltipOpts: {
                content: "%s %x 为 %y",
                xDateFormat: "%H:%M:%S",

                onHover: function(flotItem, $tooltipEl) {
                    // console.log(flotItem, $tooltipEl);
                }
            }

        });

        $.plot($("#flot-line-chart-cpu"), [{

            data: cpu_data,
            label: "cpu"
        }], {
            xaxes: [{
                mode: 'time'
            }],
            yaxes: [{
                min: 0
            }, {
                // align if we are to the right
                alignTicksWithAxis: position === "right" ? 1 : null,
                position: position,
                tickFormatter: euroFormatter
            }],
            legend: {
                position: 'sw'
            },
            xaxis: {
                mode: "time",
                timeformat: "%H:%M:%S",
                ticks: timeTicks
            },
            colors: ["#1ab394"],
            grid: {
                color: "#999999",
                clickable: true,
                tickColor: "#D4D4D4",
                borderWidth:0,
                hoverable: true //IMPORTANT! this is needed for tooltip to work,

            },
            tooltip: true,
            tooltipOpts: {
                content: "%s %x 为 %y",
                xDateFormat: "%H:%M:%S",

                onHover: function(flotItem, $tooltipEl) {
                    // console.log(flotItem, $tooltipEl);
                }
            }

        });

        $.plot($("#flot-line-chart-gpu"), [{

            data: gpu_data,
            label: "gpu"
        }], {
            xaxes: [{
                mode: 'time'
            }],
            yaxes: [{
                min: 0
            }, {
                // align if we are to the right
                alignTicksWithAxis: position === "right" ? 1 : null,
                position: position,
                tickFormatter: euroFormatter
            }],
            legend: {
                position: 'sw'
            },
            xaxis: {
                mode: "time",
                timeformat: "%H:%M:%S",
                ticks: timeTicks
            },
            colors: ["#1ab394"],
            grid: {
                color: "#999999",
                clickable: true,
                tickColor: "#D4D4D4",
                borderWidth:0,
                hoverable: true //IMPORTANT! this is needed for tooltip to work,

            },
            tooltip: true,
            tooltipOpts: {
                content: "%s %x 为 %y",
                xDateFormat: "%H:%M:%S",

                onHover: function(flotItem, $tooltipEl) {
                    // console.log(flotItem, $tooltipEl);
                }
            }

        });

        $.plot($("#flot-line-chart-memory"), [{

            data: memory_data,
            label: "memory"
        }], {
            xaxes: [{
                mode: 'time'
            }],
            yaxes: [{
                min: 0
            }, {
                // align if we are to the right
                alignTicksWithAxis: position === "right" ? 1 : null,
                position: position,
                tickFormatter: euroFormatter
            }],
            legend: {
                position: 'sw'
            },
            xaxis: {
                mode: "time",
                timeformat: "%H:%M:%S",
                ticks: timeTicks
            },
            colors: ["#1ab394"],
            grid: {
                color: "#999999",
                clickable: true,
                tickColor: "#D4D4D4",
                borderWidth:0,
                hoverable: true //IMPORTANT! this is needed for tooltip to work,

            },
            tooltip: true,
            tooltipOpts: {
                content: "%s %x 为 %y",
                xDateFormat: "%H:%M:%S",

                onHover: function(flotItem, $tooltipEl) {
                    // console.log(flotItem, $tooltipEl);
                }
            }

        });
    }

    doPlot("right");
    plotTemperature(temperature_data);

    $("button").click(function () {
                        doPlot($(this).text());
                    });

    $("#SamuraiShowdownNETFLIX").click(function() {
        doPlot($(this).text());
    });

    $("#warriors").click(function() {
        doPlot($(this).text());
    });

});
}

    });



$("#SamuraiShowdownNETFLIX").click(function ()
{
    // location.reload(true)
    $.ajax('/perfdata?department=SamuraiShowdownNETFLIX',
        {
            dataType: 'json',
            success: function (msg) {
                var cpu_data = toLocalTime(msg.cpu_data)
                var fps_data = toLocalTime(msg.fps_data)
                var gpu_data = toLocalTime(msg.gpu_data)
                var memory_data = toLocalTime(msg.memory_data)
                var temperature_data = toLocalTime(msg.temperature_data)

                //Flot Multiple Axes Line Char
                $(function () {


                    function euroFormatter(v, axis) {
                        return "" + v.toFixed(axis.tickDecimals);
                    }


                    function doPlot(position) {

                        // console.log(res)
                        // console.log(cpu_data)
                        // console.log(fps_data)
                        // console.log(gpu_data)
                        // console.log(memory_data)

                        $.plot($("#flot-line-chart-fps"), [{

                            data: fps_data,
                            label: "fps",
                            yaxis: 3
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth: 0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function (flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-cpu"), [{

                            data: cpu_data,
                            label: "cpu"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth: 0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function (flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-gpu"), [{

                            data: gpu_data,
                            label: "gpu"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth: 0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function (flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-memory"), [{

                            data: memory_data,
                            label: "memory"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth: 0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function (flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });
                    }

                    doPlot("right");
                    plotTemperature(temperature_data);

                    $("button").click(function () {
                        doPlot($(this).text());
                    });

                });
            }

        }
    )
})


$("#warriors").click(function ()
{
    // location.reload(true)
    $.ajax('/perfdata?department=warriors',
        {
            dataType: 'json',
            success: function (msg) {
                var cpu_data = toLocalTime(msg.cpu_data)
                var fps_data = toLocalTime(msg.fps_data)
                var gpu_data = toLocalTime(msg.gpu_data)
                var memory_data = toLocalTime(msg.memory_data)
                var temperature_data = toLocalTime(msg.temperature_data)

                //Flot Multiple Axes Line Char
                $(function() {





                    function euroFormatter(v, axis) {
                        return ""+v.toFixed(axis.tickDecimals);
                    }


                    function doPlot(position) {

                        // console.log(res)
                        // console.log(cpu_data)
                        // console.log(fps_data)
                        // console.log(gpu_data)
                        // console.log(memory_data)

                        $.plot($("#flot-line-chart-fps"), [{

                            data: fps_data,
                            label: "fps",
                            yaxis: 3
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth:0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function(flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-cpu"), [{

                            data: cpu_data,
                            label: "cpu"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth:0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function(flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-gpu"), [{

                            data: gpu_data,
                            label: "gpu"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth:0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function(flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });

                        $.plot($("#flot-line-chart-memory"), [{

                            data: memory_data,
                            label: "memory"
                        }], {
                            xaxes: [{
                                mode: 'time'
                            }],
                            yaxes: [{
                                min: 0
                            }, {
                                // align if we are to the right
                                alignTicksWithAxis: position === "right" ? 1 : null,
                                position: position,
                                tickFormatter: euroFormatter
                            }],
                            legend: {
                                position: 'sw'
                            },
                            xaxis: {
                                mode: "time",
                                timeformat: "%H:%M:%S",
                                ticks: timeTicks
                            },
                            colors: ["#1ab394"],
                            grid: {
                                color: "#999999",
                                clickable: true,
                                tickColor: "#D4D4D4",
                                borderWidth:0,
                                hoverable: true //IMPORTANT! this is needed for tooltip to work,

                            },
                            tooltip: true,
                            tooltipOpts: {
                                content: "%s %x 为 %y",
                                xDateFormat: "%H:%M:%S",

                                onHover: function(flotItem, $tooltipEl) {
                                    // console.log(flotItem, $tooltipEl);
                                }
                            }

                        });
                    }

                    doPlot("right");
                    plotTemperature(temperature_data);

                    $("button").click(function() {
                        doPlot($(this).text());
                    });

                });
            }

        }
    )
})
