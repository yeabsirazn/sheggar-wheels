
"use client";

import { useEffect, useState } from "react";
import initialCars from "@/data/cars";
import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";

const OWNER_CARS_KEY = "sheggar_wheels_owner_cars";

export function useOwnerCars() {
  const [cars, setCars] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCars = getLocalData(
      OWNER_CARS_KEY,
      initialCars
    );

    setCars(savedCars);
    setIsLoaded(true);
  }, []);

  function addCar(newCar) {
    const updatedCars = [
      ...cars,
      {
        ...newCar,
        id: `CAR-${Date.now()}`,
      },
    ];

    const saved = setLocalData(
      OWNER_CARS_KEY,
      updatedCars
    );

    if (saved) {
      setCars(updatedCars);
    }

    return saved;
  }

  function updateCar(carId, updatedData) {
    const updatedCars = cars.map((car) =>
      car.id === carId
        ? { ...car, ...updatedData, id: car.id }
        : car
    );

    const saved = setLocalData(
      OWNER_CARS_KEY,
      updatedCars
    );

    if (saved) {
      setCars(updatedCars);
    }

    return saved;
  }

  function deleteCar(carId) {
    const updatedCars = cars.filter(
      (car) => car.id !== carId
    );

    const saved = setLocalData(
      OWNER_CARS_KEY,
      updatedCars
    );

    if (saved) {
      setCars(updatedCars);
    }

    return saved;
  }

  return {
    cars,
    addCar,
    updateCar,
    deleteCar,
    isLoaded,
  };
}
