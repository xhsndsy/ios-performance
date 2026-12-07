import logging
import os

from flask import Flask, jsonify, request
from flask import render_template, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename
from utils import getPerfData, getPackageName


app = Flask(__name__)

CORS(app, resources=r'/*')

# def reserveStr(response):
#     res = response.strip('[')
#     res = res.strip(']')
#     res = res.split(',')
#     print(type(res))
#     print(res)


@app.route("/perfdata", methods=["GET", "POST"])
def perfData():
    cpu_data = []
    gpu_data = []
    fps_data = []
    memory_data = []
    temperature_data = []

    pakname = request.values.get('department')

    try:
        cpu_data, gpu_data, fps_data, memory_data, temperature_data = getPerfData('./static/' + pakname)
    except:
        print('this request has no department')
    return jsonify({
        "cpu_data" : cpu_data,
        "gpu_data" : gpu_data,
        "fps_data" : fps_data,
        "memory_data" : memory_data,
        "temperature_data" : temperature_data
    })


@app.route("/upload", methods=["POST"])
def uploadData():
    file = request.files['file']
    # print(file)
    file.save('./static/' + secure_filename(file.filename))
    return jsonify('OK')

METRIC_FILES = ('cpu.txt', 'gpu.txt', 'fps.txt', 'memory.txt', 'temperature.txt')


@app.route("/")
def index():
    departments = []
    static_dir = os.path.join(app.root_path, 'static')
    for name in sorted(os.listdir(static_dir)):
        path = os.path.join(static_dir, name)
        if os.path.isdir(path) and any(os.path.exists(os.path.join(path, f)) for f in METRIC_FILES):
            departments.append(name)
    return render_template("perf_show.html", departments=departments)


@app.route("/hplus/<path:filename>")
def hplus_static(filename):
    return send_from_directory(os.path.join(app.root_path, "hplus"), filename)


if __name__ == '__main__':
    app.run(debug=True)