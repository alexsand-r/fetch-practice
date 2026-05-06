import { useState, useEffect } from "react";
import { Loader } from "./components/Loader";
import type { Car } from "./components/types/Car";
import { Table } from "./components/Table";
import { getCars } from "./services/services";
import { deleteCars } from "./services/services";
import { updateCar } from "./services/services";

import { Forma } from "./components/Forma";
type SortOrder = "asc" | "desc";

function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoader, setIsLoader] = useState(true);
  const [isError, setIsError] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [editingCar, setEditingCar] = useState<Car | null>(null); // стан для редагування

  const stopLoader = () => {
    setTimeout(() => {
      setIsLoader(false);
    }, 300);
  };

  const sortMileage = () => {
    if (sortOrder === "asc") {
      const sorted = [...cars].sort((a, b) => a.mileage - b.mileage);
      setCars(sorted);
      setSortOrder("desc");
    } else {
      const sorted = [...cars].sort((a, b) => b.mileage - a.mileage);
      setCars(sorted);
      setSortOrder("asc");
    }
  };

  useEffect(() => {
    getCars()
      .then((carItem) => {
        setCars(carItem);
      })
      .catch(() => {
        setIsError(true);
      })
      .finally(() => {
        stopLoader();
      });
  }, []);

  const handleDelete = (id: string) => {
    deleteCars(id)
      .then(() => {
        setCars((prev) => prev.filter((car) => car.id !== id));
      })
      .catch(() => {
        setIsError(true);
      });
  };

  const addCarToState = (newCar: Car) => {
    setCars((prev) => [...prev, newCar]);
  };

  // передається на форму
  const handleUpdate = (id: string, updatedData: Omit<Car, "id">) => {
    updateCar(id, updatedData)
      .then((updatedCar) => {
        setCars((prev) =>
          prev.map((car) => (car.id === id ? updatedCar : car)),
        );
      })
      .catch(() => {
        setIsError(true);
      });
  };

  //  передається на кнопку редагування у таблицю
  const handleEdit = (car: Car) => {
    setEditingCar(car);
    // console.log(editingCar);
  };

  return (
    <>
      <div className="my-container">
        <h1 className="text-3xl font-bold mb-6 text-center">List of cars</h1>
        {isLoader && <Loader />}
        {!isLoader && isError && (
          <p className="text-center">Оппссс! Щось пішло не так 😢</p>
        )}
        <Forma
          addCarToState={addCarToState}
          handleUpdate={handleUpdate}
          editingCar={editingCar}
          setEditingCar={setEditingCar}
        />
        {!isLoader && !isError && (
          <Table
            cars={cars}
            sortMileage={sortMileage}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        )}
      </div>
    </>
  );
}

export default App;
