//.. getCars.ts
import type { Car } from "../components/types/Car";

const URL_API_CARS = "https://69f9de9fc509a40d3aa374a5.mockapi.io/cars";

export function getCars(): Promise<Car[]> {
  return fetch(URL_API_CARS, { method: "GET" }).then((response) => {
    if (!response.ok) {
      throw new Error("error");
    }

    return response.json();
  });
}

export function deleteCars(id: string): Promise<void> {
  return fetch(`${URL_API_CARS}/${id}`, { method: "DELETE" }).then(
    (response) => {
      if (!response.ok) {
        throw new Error("error");
      }
    },
  );
}

export function addCar(car: Omit<Car, "id">): Promise<Car> {
  return fetch(URL_API_CARS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(car),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("error");
    }

    return response.json();
  });
}

export function updateCar(id: string, car: Omit<Car, "id">): Promise<Car> {
  return fetch(`${URL_API_CARS}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(car),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("error");
    }

    return response.json();
  });
}
