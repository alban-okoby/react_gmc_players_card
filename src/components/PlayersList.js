import React from "react";
import players from "../data/players";
import Player from "./Player";
import { Container, Row } from "react-bootstrap";

function PlayersList() {
  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Top Football Players</h2>
      <Row className="d-flex justify-content-center flex-wrap">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
