import React from 'react'
 
// ─── Types ────────────────────────────────────────────────────────────────────
 
// Task 5: Added 'priority' field
type Priority = 'High' | 'Medium' | 'Low'
 
type Issue = {
  id: number;
  status: string;
  owner: string;
  created: Date;
  effort: number;
  completionDate?: Date;
  title: string;
  priority: Priority;  // Task 5: new field
};
 
// ─── Helpers ──────────────────────────────────────────────────────────────────
 
// Task 6: Clean date format — "Aug 15, 2016" instead of "Mon Aug 15 2016"
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
 
// ─── Styles ───────────────────────────────────────────────────────────────────
 
const borderedStyle: React.CSSProperties = {
  border: "1px solid silver",
  padding: 6,
};
 
// ─── IssueRow ─────────────────────────────────────────────────────────────────
 
type IssueRowProps = {
  issue: Issue;
};
 
class IssueRow extends React.Component<IssueRowProps> {
  render() {
    const { issue } = this.props;
    return (
      <tr>
        <td style={borderedStyle}>{issue.id}</td>
        <td style={borderedStyle}>{issue.status}</td>
        <td style={borderedStyle}>{issue.owner}</td>
        {/* Task 6: formatDate() for clean output */}
        <td style={borderedStyle}>{formatDate(issue.created)}</td>
        <td style={borderedStyle}>{issue.effort}</td>
        <td style={borderedStyle}>
          {issue.completionDate ? formatDate(issue.completionDate) : ""}
        </td>
        <td style={borderedStyle}>{issue.title}</td>
        {/* Task 5: display priority */}
        <td style={borderedStyle}>{issue.priority}</td>
      </tr>
    );
  }
}
 
// ─── IssueTable ───────────────────────────────────────────────────────────────
 
type IssueTableProps = {
  issues: Issue[];
};
 
class IssueTable extends React.Component<IssueTableProps> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow key={issue.id} issue={issue} />
    ));
 
    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            {/* Task 1: All 8 column headers */}
            <th style={borderedStyle}>Id</th>
            <th style={borderedStyle}>Status</th>
            <th style={borderedStyle}>Owner</th>
            <th style={borderedStyle}>Created</th>
            <th style={borderedStyle}>Effort</th>
            <th style={borderedStyle}>Completion Date</th>
            <th style={borderedStyle}>Title</th>
            {/* Task 5: Priority header */}
            <th style={borderedStyle}>Priority</th>
          </tr>
        </thead>
        <tbody>{issueRows}</tbody>
      </table>
    );
  }
}
 
// ─── IssueFilter ──────────────────────────────────────────────────────────────
 
class IssueFilter extends React.Component {
  render() {
    return <div></div>;
  }
}
 
// ─── IssueAdd ─────────────────────────────────────────────────────────────────
 
class IssueAdd extends React.Component {
  render() {
    return <div>This is a placeholder for an Issue Add entry form.</div>;
  }
}
 
// ─── Sample Data ──────────────────────────────────────────────────────────────
 
// Task 5: Each issue now has a 'priority' field
const issues: Issue[] = [
  {
    id: 1,
    status: "Open",
    owner: "Ravan",
    created: new Date("2016-08-15"),
    effort: 5,
    title: "Error in console when clicking Add",
    priority: "High",
  },
  {
    id: 2,
    status: "Assigned",
    owner: "Eddie",
    created: new Date("2016-08-16"),
    effort: 14,
    completionDate: new Date("2016-08-30"),
    title: "Missing bottom border on panel",
    priority: "Medium",
  },
  // Task 2: Third issue
  {
    id: 3,
    status: "New",
    owner: "Jimmy",
    created: new Date("2026-03-31"),
    effort: 3,
    completionDate: undefined,
    title: "Dropdown menu overlaps modal on mobile viewport",
    priority: "Low",
  },
];
 
// ─── IssueList (root) ─────────────────────────────────────────────────────────
 
type IssueListState = {
  issues: Issue[];
};
 
class IssueList extends React.Component<{}, IssueListState> {
  constructor(props: {}) {
    super(props);
    this.state = { issues };
  }
 
  render() {
    return (
      <div>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <hr />
        {/* Task 3: Row count below the first <hr /> */}
        <p>Total Issues: {this.state.issues.length}</p>
        <IssueTable issues={this.state.issues} />
        <hr />
        <IssueAdd />
      </div>
    );
  }
}
 
export default IssueList;
 