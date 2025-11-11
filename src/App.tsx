import { useState } from "react";
import "./App.css";
import { Button } from "react-bootstrap";

//Array de listado de bandas de musica
const bandas = [
  "Metallica",
  "Megadeth",
  "Iron Maiden",
  "Slayer",
  "Anthrax",
  "Pantera",
  "Judas Priest",
  "Black Sabbath",
  "AC/DC",
];

function filterBands(bands: string[], query: string) {
  return bands.filter((band) =>
    band.toLowerCase().includes(query.toLowerCase())
  );
}

function App() {
  const [text, setText] = useState("");

  const filteredBandas = filterBands(bandas, text);

  return (
    <>
      <input
        value={text}
        type="text"
        placeholder="Escribe una banda de musica"
        onChange={(ev) => setText(ev.target.value)}
      />
      <List filteredBandas={filteredBandas} />
      <Button onClick={() => setText("")} variant="primary">
        Limpiar
      </Button>
    </>
  );
}

function List({ filteredBandas }: { filteredBandas: string[] }) {
  return filteredBandas.map((banda) => <div key={banda}>{banda}</div>);
}

export default App;
