
function App() {
  return (
    <div>
      <div>
        <label htmlFor="tytulFilmu">Tytuł filmu</label>
        <input
          type="text"
          id="tytulFilmu"
        />
      </div>

      <div>
        <label htmlFor="rodzajFilmu">Rodzaj</label>
        <select id="rodzajFilmu">
          <option value=""></option>
          <option value="1">Komedia</option>
          <option value="2">Obyczajowy</option>
          <option value="3">Sensacyjny</option>
          <option value="4">Horror</option>
        </select>
      </div>

      <button type="button">Dodaj</button>
    </div>
  );
}

export default App;
