import { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];

function App() {
  const [inputValue, setInputValue] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">React UI Components Demo</h1>

      <div>
        <InputField
          label="Name"
          placeholder="Enter your name"
          helperText="This is a helper text"
          errorMessage="This field is required"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          invalid={inputValue === ""}
        />
      </div>

      <div>
        <DataTable
          data={sampleData}
          columns={[
            { key: "id", title: "ID", dataIndex: "id", sortable: true },
            { key: "name", title: "Name", dataIndex: "name", sortable: true },
            { key: "email", title: "Email", dataIndex: "email" },
          ]}
          selectable
          onRowSelect={(rows) => setSelectedUsers(rows)}
        />
        <div className="mt-2">
          Selected Users: {selectedUsers.map((u) => u.name).join(", ")}
        </div>
      </div>
    </div>
  );
}

export default App;
