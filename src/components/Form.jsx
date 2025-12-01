import React from "react";
import { Input } from "antd";
import { Button } from "antd";
import "./Form.css";

function Form() {
  return (
    <div className="container">
      <div className="form">
        <div className="titulo">
          <h2>Registro</h2>
        </div>
        <Input placeholder="Nombre" />
        <Input placeholder="Correo Electrónico" type="email" />
        <Input placeholder="Contraseña" type="password" />
        <div className="btn">
          <Button type="submit">Enviar</Button>
        </div>
      </div>
    </div>
  );
}

export default Form;
