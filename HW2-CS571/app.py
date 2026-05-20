from flask import Flask, render_template,request, url_for, flash, redirect, jsonify
import joblib
import pandas as pd

app = Flask(__name__)
app.config['SECRET_KEY'] ='5be7407048585e75c80c6a73ff451ac79ca49f3809528000'
# ...

@app.route('/', methods=('GET', 'POST'))
def create():
    pred=''
    if request.method == "POST":
        age = request.form["age"]
        weight = request.form["weight"]
    
        # print(age, weight)
        clf = joblib.load("regrx.pkl")
        x = pd.DataFrame([[age, weight]], columns=["Age", "Weight"])

        pred = clf.predict(x)[0]

    return render_template('index.html', data=pred)

