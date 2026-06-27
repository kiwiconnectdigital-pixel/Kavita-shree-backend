import { useEffect, useState } from "react";
import axios from "axios";

interface Note {
  _id: string;
  boardName: string;
  className: string;
  image: string;
}

const API_URL = "http://localhost:5000";

const Notes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [boards, setBoards] = useState<string[]>([]);
  const [classes, setClasses] = useState<string[]>([]);
  const [boardFilter, setBoardFilter] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, []);

  useEffect(() => {
    let filtered = [...notes];

    if (boardFilter) {
      filtered = filtered.filter(
        (note) => note.boardName === boardFilter
      );
    }

    if (classFilter) {
      filtered = filtered.filter(
        (note) => note.className === classFilter
      );
    }

    setFilteredNotes(filtered);
  }, [boardFilter, classFilter, notes]);

  const loadNotes = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/api/notes`);

      const notesData: Note[] = res.data.notes || [];

      setNotes(notesData);
      setFilteredNotes(notesData);

      const uniqueBoards = [
        ...new Set(notesData.map((note) => note.boardName)),
      ];

      const uniqueClasses = [
        ...new Set(notesData.map((note) => note.className)),
      ].sort((a, b) => Number(a) - Number(b));

      setBoards(uniqueBoards);
      setClasses(uniqueClasses);
    } catch (error) {
      console.error("Error loading notes:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="notes-page">
      <div className="container">
        <h1>Study Notes</h1>

        <div className="filters">
          <select
            value={boardFilter}
            onChange={(e) => setBoardFilter(e.target.value)}
          >
            <option value="">All Boards</option>

            {boards.map((board) => (
              <option key={board} value={board}>
                {board}
              </option>
            ))}
          </select>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="">All Classes</option>

            {classes.map((cls) => (
              <option key={cls} value={cls}>
                Class {cls}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="empty-state">Loading Notes...</div>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">No Notes Found</div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => {
              const fileUrl = `${API_URL}/uploads/${note.image}`;

              const isPdf =
                note.image?.toLowerCase().endsWith(".pdf");

              return (
                <div className="card" key={note._id}>
                  <div className="image-wrapper">
                    {isPdf ? (
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
                        alt="PDF"
                      />
                    ) : (
                      <img
                        src={fileUrl}
                        alt={`${note.boardName}-${note.className}`}
                      />
                    )}
                  </div>

                  <div className="content">
                    <span className="board">
                      {note.boardName}
                    </span>

                    <h3>Class {note.className}</h3>

                    <div className="buttons">
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-view"
                      >
                        Open Note
                      </a>

                      <a
                        href={fileUrl}
                        download={note.image}
                        className="btn btn-download"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .notes-page{
          min-height:100vh;
          padding:40px 20px;
          background:#f5f7fb;
        }

        .container{
          max-width:1200px;
          margin:auto;
        }

        h1{
          text-align:center;
          margin-bottom:30px;
        }

        .filters{
          display:flex;
          gap:15px;
          justify-content:center;
          margin-bottom:30px;
          flex-wrap:wrap;
        }

        .filters select{
          padding:12px 15px;
          border-radius:10px;
          border:1px solid #ddd;
          min-width:180px;
        }

        .notes-grid{
          display:grid;
          grid-template-columns:repeat(auto-fill,minmax(280px,1fr));
          gap:25px;
        }

        .card{
          background:#fff;
          border-radius:16px;
          overflow:hidden;
          box-shadow:0 5px 20px rgba(0,0,0,.08);
          display:flex;
          flex-direction:column;
        }

        .image-wrapper{
          height:300px;
        }

        .image-wrapper img{
          width:100%;
          height:100%;
          object-fit:cover;
        }

        .content{
          padding:20px;
          display:flex;
          flex-direction:column;
          flex:1;
        }

        .board{
          background:#eef2ff;
          color:#4338ca;
          padding:6px 12px;
          border-radius:20px;
          width:fit-content;
          font-size:13px;
          font-weight:600;
        }

        .content h3{
          margin:15px 0;
        }

        .buttons{
          display:flex;
          gap:10px;
          margin-top:auto;
        }

        .btn{
          flex:1;
          text-align:center;
          text-decoration:none;
          padding:10px;
          color:white;
          border-radius:8px;
          font-weight:600;
        }

        .btn-view{
          background:#2563eb;
        }

        .btn-download{
          background:#16a34a;
        }

        .empty-state{
          text-align:center;
          padding:80px 20px;
          color:#666;
          font-size:18px;
        }

        @media(max-width:768px){
          .buttons{
            flex-direction:column;
          }
        }
      `}</style>
    </div>
  );
};

export default Notes;