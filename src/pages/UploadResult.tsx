import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/results";

export default function UploadResult() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    boardName: "",
    className: "",
    percentage: "",
    result: "Pass",
  });

  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitSingle = async () => {
    try {
      setLoading(true);

      await axios.post(API_URL, {
        ...formData,
        percentage: Number(formData.percentage),
      });

      alert("Result Added Successfully");

      setFormData({
        studentName: "",
        rollNumber: "",
        boardName: "",
        className: "",
        percentage: "",
        result: "Pass",
      });
    } catch (err) {
      console.log(err);
      alert("Error");
    } finally {
      setLoading(false);
    }
  };

  const uploadExcel = async () => {
    if (!excelFile) return alert("Select Excel File");

    try {
      const fd = new FormData();
      fd.append("file", excelFile);

      await axios.post(`${API_URL}/excel`, fd);

      alert("Excel Uploaded Successfully");
      setExcelFile(null);
    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }
  };

  return (
    <div className="container">
      <h1>Upload Results</h1>

      <div className="card">
        <h2>Single Result</h2>

        <input
          name="studentName"
          placeholder="Student Name"
          value={formData.studentName}
          onChange={handleChange}
        />

        <input
          name="rollNumber"
          placeholder="Roll Number"
          value={formData.rollNumber}
          onChange={handleChange}
        />

        <input
          name="boardName"
          placeholder="Board Name"
          value={formData.boardName}
          onChange={handleChange}
        />

        <input
          name="className"
          placeholder="Class"
          value={formData.className}
          onChange={handleChange}
        />

        <input
          name="percentage"
          type="number"
          placeholder="Percentage"
          value={formData.percentage}
          onChange={handleChange}
        />

        <select
          name="result"
          value={formData.result}
          onChange={handleChange}
        >
          <option value="Pass">Pass</option>
          <option value="Fail">Fail</option>
        </select>

        <button onClick={submitSingle} disabled={loading}>
          {loading ? "Saving..." : "Save Result"}
        </button>
      </div>

      <div className="card">
        <h2>Excel Upload</h2>

        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) =>
            setExcelFile(e.target.files?.[0] || null)
          }
        />

        <button onClick={uploadExcel}>
          Upload Excel
        </button>
      </div>

      <style>{`
        .container{
          max-width:700px;
          margin:auto;
          padding:40px 20px;
        }

        .card{
          background:white;
          padding:25px;
          border-radius:15px;
          box-shadow:0 4px 15px rgba(0,0,0,.1);
          margin-bottom:25px;
        }

        input,select{
          width:100%;
          padding:12px;
          margin-bottom:12px;
          border:1px solid #ddd;
          border-radius:8px;
        }

        button{
          width:100%;
          padding:12px;
          border:none;
          border-radius:8px;
          background:#2563eb;
          color:white;
          cursor:pointer;
        }
      `}</style>
    </div>
  );
}