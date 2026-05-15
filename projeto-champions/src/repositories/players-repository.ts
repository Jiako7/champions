import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const playersDatabase: PlayerModel[] = [
  {
    id: 1,
    name: "Vinicius Jr.",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 96,
      Shooting: 84,
      Passing: 79,
      Dribbling: 92,
      Defending: 32,
      Physical: 73,
    },
  },
  {
    id: 2,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 89,
      Pace: 82,
      Shooting: 84,
      Passing: 86,
      Dribbling: 88,
      Defending: 78,
      Physical: 84,
    },
  },
  {
    id: 3,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 75,
      Shooting: 94,
      Passing: 83,
      Dribbling: 84,
      Defending: 48,
      Physical: 83,
    },
  },
  {
    id: 4,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 80,
      Shooting: 74,
      Passing: 88,
      Dribbling: 91,
      Defending: 72,
      Physical: 74,
    },
  },
  {
    id: 5,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 90,
      Shooting: 85,
      Passing: 83,
      Dribbling: 89,
      Defending: 58,
      Physical: 76,
    },
  },
];

export const getAllPlayers = async (): Promise<PlayerModel[]> => {
  return playersDatabase;
};

export const getPlayerById = async (
  playerId: number
): Promise<PlayerModel | undefined> => {
  return playersDatabase.find((player) => player.id === playerId);
};

export const addNewPlayer = async (
  newPlayer: PlayerModel
): Promise<void> => {
  playersDatabase.push(newPlayer);
};

export const removePlayer = async (
  playerId: number
): Promise<boolean> => {
  const playerIndex = playersDatabase.findIndex(
    (player) => player.id === playerId
  );

  if (playerIndex >= 0) {
    playersDatabase.splice(playerIndex, 1);
    return true;
  }

  return false;
};

export const updatePlayerStatistics = async (
  playerId: number,
  newStatistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = playersDatabase.findIndex(
    (player) => player.id === playerId
  );

  if (playerIndex !== -1) {
    playersDatabase[playerIndex].statistics = newStatistics;
  }

  return playersDatabase[playerIndex];
};