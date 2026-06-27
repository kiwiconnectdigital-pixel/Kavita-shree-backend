import { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";

interface FormDataState {
  boardName: string;
  className: string;
}

export default function UploadNote() {
  const [form, setForm] = useState<FormDataState>({
    boardName: "",
    className: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image");
      return;
    }

    const data = new FormData();
    data.append("boardName", form.boardName);
    data.append("className", form.className);
    data.append("image", image);

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/notes",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Note uploaded successfully");

      setForm({
        boardName: "",
        className: "",
      });

      setImage(null);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Upload Notes</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Board Name</label>

            <select
              name="boardName"
              value={form.boardName}
              onChange={handleChange}
              required
            >
              <option value="">Select Board</option>
              <option value="MP Board">MP Board</option>
              <option value="CBSE">CBSE</option>
            </select>
          </div>

          <div className="form-group">
            <label>Class Name</label>

            <select
              name="className"
              value={form.className}
              onChange={handleChange}
              required
            >
              <option value="">Select Class</option>
              <option value="6">Class 6</option>
              <option value="7">Class 7</option>
              <option value="8">Class 8</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
              <option value="11">Class 11</option>
              <option value="12">Class 12</option>
            </select>
          </div>

          <div className="form-group">
            <label>Note Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Upload Note"}
          </button>
        </form>
      </div>

      <style>{`
        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f7fb;
          padding: 20px;
        }

        .card {
          width: 100%;
          max-width: 500px;
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }

        input,
        select {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          box-sizing: border-box;
        }

        button {
          width: 100%;
          padding: 12px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
        }

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}