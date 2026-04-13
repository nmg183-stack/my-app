import React from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Issue = {
  id: number;
  status: string;
  owner: string;
  created: Date;
  effort: number;
  completionDate?: Date;
  title: string;
  priority: string;
};

// ─── Helper ───────────────────────────────────────────────────────────────────

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const borderedStyle: React.CSSProperties = {
  border: "1px solid silver",
  padding: 6,
};

// ─── IssueRow ─────────────────────────────────────────────────────────────────

class IssueRow extends React.Component<{
  issue: Issue;
  deleteIssue: (id: number) => void;
}> {
  render() {
    const { issue } = this.props;
    return (
      <tr>
        <td style={borderedStyle}>{issue.id}</td>
        <td style={borderedStyle}>{issue.status}</td>
        <td style={borderedStyle}>{issue.owner}</td>
        <td style={borderedStyle}>{formatDate(issue.created)}</td>
        <td style={borderedStyle}>{issue.effort}</td>
        <td style={borderedStyle}>
          {issue.completionDate ? formatDate(issue.completionDate) : ""}
        </td>
        <td style={borderedStyle}>{issue.title}</td>
        <td style={borderedStyle}>{issue.priority}</td>
        {/* Actions column */}
        <td style={borderedStyle}>
          <button
            onClick={() => this.props.deleteIssue(issue.id)}
            style={deleteButtonStyle}
          >
            Delete
          </button>
        </td>
      </tr>
    );
  }
}

// ─── IssueTable ───────────────────────────────────────────────────────────────

class IssueTable extends React.Component<{
  issues: Issue[];
  deleteIssue: (id: number) => void;
}> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow
        key={issue.id}
        issue={issue}
        deleteIssue={this.props.deleteIssue}
      />
    ));

    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={borderedStyle}>Id</th>
            <th style={borderedStyle}>Status</th>
            <th style={borderedStyle}>Owner</th>
            <th style={borderedStyle}>Created</th>
            <th style={borderedStyle}>Effort</th>
            <th style={borderedStyle}>Completion Date</th>
            <th style={borderedStyle}>Title</th>
            <th style={borderedStyle}>Priority</th>
            <th style={borderedStyle}>Actions</th>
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

type IssueAddProps = {
  addIssue: (issue: Issue) => void;
};

type IssueAddState = {
  owner: string;
  title: string;
  effort: string;
  completionDate: string;
  priority: string;
  errors: {        // Task 6: holds per-field validation messages
    owner?: string;
    title?: string;
    effort?: string;
  };
};

class IssueAdd extends React.Component<IssueAddProps, IssueAddState> {
  constructor(props: IssueAddProps) {
    super(props);
    this.state = {
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
      errors: {},
    };
  }

  // Task 3 Part 1: single handler connected to all inputs via name attribute
  handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<IssueAddState, keyof IssueAddState>);
  };

  // Task 6 Part 2: validate all fields before submission
  validate(): boolean {
    const errors: IssueAddState["errors"] = {};

    if (!this.state.owner || this.state.owner.trim().length < 3) {
      errors.owner = "Owner must be at least 3 characters.";
    }
    if (!this.state.title || this.state.title.trim().length < 5) {
      errors.title = "Title must be at least 5 characters.";
    }
    const effortNum = Number(this.state.effort);
    if (!this.state.effort || isNaN(effortNum) || effortNum <= 0) {
      errors.effort = "Effort must be a positive number.";
    }

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  }

  // Task 3 Part 2: prevent default browser refresh, then call addIssue
  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // stops page reload on form submit

    // Task 6: abort if validation fails
    if (!this.validate()) return;

    const newIssue: Issue = {
      id: 0,  // IssueList.addIssue() assigns the real id
      status: "Open",
      owner: this.state.owner,
      created: new Date(),
      effort: Number(this.state.effort),
      completionDate: this.state.completionDate
        ? new Date(this.state.completionDate)
        : undefined,
      title: this.state.title,
      priority: this.state.priority,
    };

    this.props.addIssue(newIssue);

    // Reset form after successful add
    this.setState({
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
      errors: {},
    });
  };

  render() {
    const { errors } = this.state;
    return (
      // Task 6 Part 1: container with border and padding
      <div style={formContainerStyle}>
        <h2 style={{ marginTop: 0, marginBottom: 16, fontSize: 16 }}>
          Add New Issue
        </h2>
        {/* Task 3 Part 3: onSubmit wired to handleSubmit */}
        <form onSubmit={this.handleSubmit} style={formRowStyle}>

          <div style={fieldGroupStyle}>
            <input
              name="owner"
              placeholder="Owner"
              value={this.state.owner}
              onChange={this.handleChange}
              style={inputStyle}
            />
            {errors.owner && <span style={errorStyle}>{errors.owner}</span>}
          </div>

          <div style={fieldGroupStyle}>
            <input
              name="title"
              placeholder="Title"
              value={this.state.title}
              onChange={this.handleChange}
              style={inputStyle}
            />
            {errors.title && <span style={errorStyle}>{errors.title}</span>}
          </div>

          <div style={fieldGroupStyle}>
            <input
              name="effort"
              placeholder="Effort"
              value={this.state.effort}
              onChange={this.handleChange}
              style={{ ...inputStyle, width: 80 }}
            />
            {errors.effort && <span style={errorStyle}>{errors.effort}</span>}
          </div>

          <div style={fieldGroupStyle}>
            <input
              name="completionDate"
              type="date"
              value={this.state.completionDate}
              onChange={this.handleChange}
              style={inputStyle}
            />
          </div>

          <div style={fieldGroupStyle}>
            <select
              name="priority"
              value={this.state.priority}
              onChange={this.handleChange}
              style={inputStyle}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <button type="submit" style={addButtonStyle}>
            Add Issue
          </button>
        </form>
      </div>
    );
  }
}

// ─── IssueList ────────────────────────────────────────────────────────────────

type IssueListState = {
  issues: Issue[];
};

class IssueList extends React.Component<{}, IssueListState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      issues: [
        {
          id: 1,
          status: "Open",
          owner: "John",
          created: new Date("2016-08-15"),
          effort: 5,
          completionDate: undefined,
          title: "Error in console when clicking Add",
          priority: "High",
        },
        {
          id: 2,
          status: "Assigned",
          owner: "Emma",
          created: new Date("2016-08-16"),
          effort: 14,
          completionDate: new Date("2016-08-30"),
          title: "Missing bottom border on panel",
          priority: "Low",
        },
      ],
    };
  }

  // Task 1: immutable add using spread operator
  addIssue = (issue: Issue) => {
    // Task 4: log BEFORE setState — shows old (current) state
    console.log("addIssue called. State BEFORE update:", this.state.issues);

    this.setState((prevState) => {
      const newId = Math.max(...prevState.issues.map((i) => i.id)) + 1;
      const updatedIssue = { ...issue, id: newId };
      const newIssues = [...prevState.issues, updatedIssue]; // spread = new array
      console.log("New issues array being set:", newIssues);
      return { issues: newIssues };
    });

    // Task 4: still shows OLD state — setState is asynchronous!
    console.log("After setState() call (async — still old state):", this.state.issues);
  };

  // Task 2: immutable delete using filter()
  deleteIssue = (id: number) => {
    // Task 4: log BEFORE setState
    console.log("deleteIssue called for id:", id, "State BEFORE:", this.state.issues);

    this.setState((prevState) => ({
      issues: prevState.issues.filter((issue) => issue.id !== id), // filter = new array
    }));

    // Task 4: still shows OLD state — setState is asynchronous!
    console.log("After setState() call (async — still old state):", this.state.issues);
  };

  render() {
    return (
      <React.Fragment>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <hr />
        <p>Total Issues: {this.state.issues.length}</p>
        <IssueTable
          issues={this.state.issues}
          deleteIssue={this.deleteIssue}
        />
        <hr />
        <IssueAdd addIssue={this.addIssue} />
      </React.Fragment>
    );
  }
}

export default IssueList;

// ─── Styles ───────────────────────────────────────────────────────────────────

// Task 6 Part 1: form container
const formContainerStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  borderRadius: 6,
  padding: "16px 20px",
  marginTop: 12,
  backgroundColor: "#fafafa",
  maxWidth: 960,
};

const formRowStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  alignItems: "flex-start",
};

const fieldGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
};

const inputStyle: React.CSSProperties = {
  padding: "6px 10px",
  border: "1px solid #bbb",
  borderRadius: 4,
  fontSize: 14,
  minWidth: 130,
};

const addButtonStyle: React.CSSProperties = {
  padding: "7px 18px",
  backgroundColor: "#0070f3",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  fontSize: 14,
  cursor: "pointer",
  alignSelf: "flex-start",
};

const deleteButtonStyle: React.CSSProperties = {
  padding: "3px 10px",
  backgroundColor: "#e53e3e",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  fontSize: 13,
  cursor: "pointer",
};

const errorStyle: React.CSSProperties = {
  color: "#c0392b",
  fontSize: 12,
  maxWidth: 160,
};
