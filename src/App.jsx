
function App() {
  return (
    <div>
      <div className="mb-3">
        <label htmlFor="tytulFilmu" className="form-label">
          Tytuł filmu
        </label>
        <input
          type="text"
          id="tytulFilmu"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="rodzajFilmu" className="form-label">
          Rodzaj
        </label>
        <select
          id="rodzajFilmu"
          className="form-select"
        >
          <option value=""></option>
          <option value="1">Komedia</option>
          <option value="2">Obyczajowy</option>
          <option value="3">Sensacyjny</option>
          <option value="4">Horror</option>
        </select>
      </div>

      <button type="button" className="btn btn-primary">
        Dodaj
      </button>
    </div>
  );
}

export default App;
