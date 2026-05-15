from flask import Flask
from flask_cors import CORS

from services.metrics import (
    calculate_metrics,
    monthly_cycle_time_chart,
    generate_ai_insights,
    bug_severity_distribution,
    developer_leaderboard,
    ai_recommendations
)

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():

    return {
        "message": "DevPulse AI Backend Running"
    }


@app.route("/metrics")
def metrics():

    data = calculate_metrics()

    return data


@app.route("/cycle-time-chart")
def cycle_time_chart():

    data = monthly_cycle_time_chart()

    return data


@app.route("/ai-insights")
def ai_insights():

    insights = generate_ai_insights()

    return insights


@app.route("/bug-severity")
def bug_severity():

    data = bug_severity_distribution()

    return data

@app.route("/developer-leaderboard")
def leaderboard():

    data = developer_leaderboard()

    return data

@app.route("/ai-recommendations")
def recommendations():

    data = ai_recommendations()

    return data

if __name__ == "__main__":
    app.run(debug=True)