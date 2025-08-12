
// (use State) para guardar el valor y mostrarlo

import { useState } from "react";
import "./App.css";

export default function App() {
  const [pantalla, setPantalla] = useState("0");

  // Agregar números
  const agregarNumero = (numero: string) => {
    setPantalla((prev) => (prev === "0" ? numero : prev + numero));
  };

  // Agregar operador
  const agregarOperador = (operador: string) => {
    setPantalla((prev) => prev + operador);
  };

  // Borrar todo
  const borrar = () => {
    setPantalla("0");
  };

  // Borrar último carácter
  const borrarUltimo = () => {
    setPantalla((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  // Calcular resultado
  const calcular = () => {
    try {
      setPantalla(eval(pantalla).toString()); 
    } catch {
      setPantalla("Error");
    }
  };

  return (
    <>
      <h1>Calculadora</h1>
      <div className="calculadora">
        <div className="pantalla">{pantalla}</div>

        <button className="operador1" onClick={borrar}>C</button>
        <button className="operador" onClick={() => agregarOperador("()")}>( )</button>
        <button className="operador" onClick={() => agregarOperador("%")}>%</button>
        <button className="operador" onClick={() => agregarOperador("/")}>/</button>

        <button className="boton" onClick={() => agregarNumero("7")}>7</button>
        <button className="boton" onClick={() => agregarNumero("8")}>8</button>
        <button className="boton" onClick={() => agregarNumero("9")}>9</button>
        <button className="operador" onClick={() => agregarOperador("*")}>*</button>

        <button className="boton" onClick={() => agregarNumero("4")}>4</button>
        <button className="boton" onClick={() => agregarNumero("5")}>5</button>
        <button className="boton" onClick={() => agregarNumero("6")}>6</button>
        <button className="operador" onClick={() => agregarOperador("-")}>-</button>

        <button className="boton" onClick={() => agregarNumero("1")}>1</button>
        <button className="boton" onClick={() => agregarNumero("2")}>2</button>
        <button className="boton" onClick={() => agregarNumero("3")}>3</button>
        <button className="operador" onClick={() => agregarOperador("+")}>+</button>

        <button className="boton" onClick={borrarUltimo}>←</button>
        <button className="boton" onClick={() => agregarNumero("0")}>0</button>
        <button className="boton" onClick={() => agregarNumero(".")}>.</button>
        <button className="operador2" onClick={calcular}>=</button>
      </div>
    </>
  );
}
