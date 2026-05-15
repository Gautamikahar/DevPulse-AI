import pandas as pd

FILE_PATH = "data/assignment.xlsx"

# Load datasets
developers_df = pd.read_excel(
    FILE_PATH,
    sheet_name="Dim_Developers"
)
jira_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Jira_Issues")

pr_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Pull_Requests")

deploy_df = pd.read_excel(FILE_PATH, sheet_name="Fact_CI_Deployments")

bugs_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Bug_Reports")


def calculate_metrics():

    # Average Cycle Time
    avg_cycle_time = round(
        jira_df["cycle_time_days"].mean(), 2
    )

    # Average Lead Time
    avg_lead_time = round(
        deploy_df["lead_time_days"].mean(), 2
    )

    # Deployment Frequency
    deployment_frequency = len(deploy_df)

    # Total Bugs
    total_bugs = len(bugs_df)

    # Average PR Merge Time
    avg_pr_merge_time = round(
        pr_df["merge_time_hours"].mean(), 2
    )

    return {
        "avg_cycle_time": avg_cycle_time,
        "avg_lead_time": avg_lead_time,
        "deployment_frequency": deployment_frequency,
        "total_bugs": total_bugs,
        "avg_pr_merge_time": avg_pr_merge_time
    }

def monthly_cycle_time_chart():

    monthly_avg = (
        jira_df.groupby("month_done")["cycle_time_days"]
        .mean()
        .reset_index()
    )

    monthly_avg["cycle_time_days"] = (
        monthly_avg["cycle_time_days"]
        .round(2)
    )

    return monthly_avg.to_dict(orient="records")

def generate_ai_insights():

    metrics = calculate_metrics()

    insights = []

    # Cycle Time Insight
    if metrics["avg_cycle_time"] > 4:
        insights.append(
            "Cycle time is relatively high. Tasks may be getting blocked during development."
        )
    else:
        insights.append(
            "Cycle time looks healthy and development flow appears efficient."
        )

    # Lead Time Insight
    if metrics["avg_lead_time"] > 3:
        insights.append(
            "Lead time is slightly high. Deployment pipeline optimization may help."
        )
    else:
        insights.append(
            "Lead time is healthy with fast delivery cycles."
        )

    # Bug Insight
    if metrics["total_bugs"] > 10:
        insights.append(
            "Bug count is elevated. Additional testing and QA reviews are recommended."
        )
    else:
        insights.append(
            "Bug rate is under control with stable delivery quality."
        )

    # PR Merge Insight
    if metrics["avg_pr_merge_time"] > 10:
        insights.append(
            "PR merge time indicates possible review bottlenecks in the team."
        )
    else:
        insights.append(
            "PR review process appears efficient."
        )

    return insights

def bug_severity_distribution():

    severity_data = (
        bugs_df.groupby("severity")
        .size()
        .reset_index(name="count")
    )

    return severity_data.to_dict(orient="records")

def developer_leaderboard():

    # PR Count per Developer
    pr_count = (
        pr_df.groupby("developer_id")
        .size()
        .reset_index(name="total_prs")
    )

    # Avg Cycle Time
    cycle_time = (
        jira_df.groupby("developer_id")["cycle_time_days"]
        .mean()
        .reset_index()
    )

    # Bug Count
    bug_count = (
        bugs_df.groupby("developer_id")
        .size()
        .reset_index(name="bug_count")
    )

    # Merge All Data
    leaderboard = developers_df.merge(
        cycle_time,
        on="developer_id",
        how="left"
    )

    leaderboard = leaderboard.merge(
        pr_count,
        on="developer_id",
        how="left"
    )

    leaderboard = leaderboard.merge(
        bug_count,
        on="developer_id",
        how="left"
    )

    # Replace NaN with 0
    leaderboard = leaderboard.fillna(0)

    # Performance Score Formula
    leaderboard["performance_score"] = (
        (leaderboard["total_prs"] * 2)
        - leaderboard["bug_count"]
        - leaderboard["cycle_time_days"]
    ).round(2)

    # Select Final Columns
    leaderboard = leaderboard[
        [
            "developer_name",
            "service_type",
            "cycle_time_days",
            "total_prs",
            "bug_count",
            "performance_score"
        ]
    ]

    # Sort by Best Performance
    leaderboard = leaderboard.sort_values(
        by="performance_score",
        ascending=False
    )

    return leaderboard.to_dict(orient="records")

def ai_recommendations():

    metrics = calculate_metrics()

    recommendations = []

    # Cycle Time
    if metrics["avg_cycle_time"] > 4:
        recommendations.append(
            "Reduce task size and improve sprint planning to lower cycle time."
        )

    # Lead Time
    if metrics["avg_lead_time"] > 3:
        recommendations.append(
            "Optimize CI/CD pipelines to improve deployment speed."
        )

    # Bug Count
    if metrics["total_bugs"] > 10:
        recommendations.append(
            "Increase automated testing coverage to reduce production bugs."
        )

    # PR Merge Time
    if metrics["avg_pr_merge_time"] > 10:
        recommendations.append(
            "Improve code review turnaround by assigning dedicated reviewers."
        )

    # Positive Recommendation
    if len(recommendations) == 0:
        recommendations.append(
            "Engineering productivity metrics look healthy and stable."
        )

    return recommendations