import pandas as pd

FILE_PATH = "data/assignment.xlsx"

# Load sheets
developers_df = pd.read_excel(FILE_PATH, sheet_name="Dim_Developers")

jira_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Jira_Issues")

pr_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Pull_Requests")

deploy_df = pd.read_excel(FILE_PATH, sheet_name="Fact_CI_Deployments")

bugs_df = pd.read_excel(FILE_PATH, sheet_name="Fact_Bug_Reports")

# Print sample rows
print("\nDevelopers")
print(developers_df.head())

print("\nJira")
print(jira_df.head())

print("\nPull Requests")
print(pr_df.head())

print("\nDeployments")
print(deploy_df.head())

print("\nBug Reports")
print(bugs_df.head())