// .. Forma
import { useState, useEffect } from "react";
import { addCar } from "../services/services";
import type { Car } from "./types/Car";

interface FormaProps {
  addCarToState: (newCar: Car) => void;
  handleUpdate: (id: string, updatedData: Omit<Car, "id">) => void;
  editingCar: Car | null;
  setEditingCar: (car: Car | null) => void;
}

export const Forma = ({
  addCarToState,
  handleUpdate,
  editingCar,
  setEditingCar,
}: FormaProps) => {
  const [form, setForm] = useState({
    brand: "",
    model: "",
    mileage: "",
    fuelType: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const reset = () => {
    setForm({
      brand: "",
      model: "",
      mileage: "",
      fuelType: "",
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const carToSend = {
      ...form,
      mileage: Number(form.mileage),
    };

    if (editingCar) {
      handleUpdate(editingCar.id, carToSend);
      reset();
    } else {
      addCar(carToSend)
        .then((newCar) => {
          addCarToState(newCar);

          // очистка форми
          reset();
        })
        .catch(() => {
          // обробка помилки
        });
    }
    // вийти з режиму редагування
    setEditingCar(null);
  };

  useEffect(() => {
    if (!editingCar) {
      return;
    }
    setForm({
      brand: editingCar.brand,
      model: editingCar.model,
      mileage: String(editingCar.mileage),
      fuelType: editingCar.fuelType,
    });
  }, [editingCar]);

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mb-5 max-w-sm mx-auto shadow-2xl p-4 rounded-md flex flex-col gap-2"
      >
        <div className="mb-3 flex flex-col gap-1">
          <label htmlFor="brand" className="text-sm">
            Brand
          </label>
          <input
            name="brand"
            id="brand"
            type="text"
            placeholder="Text brand"
            value={form.brand}
            className="input input-warning border border-amber-300 w-full"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3 flex flex-col gap-1">
          <label htmlFor="model" className="text-sm">
            Model
          </label>
          <input
            name="model"
            id="model"
            type="text"
            placeholder="Text model"
            value={form.model}
            className="input input-warning border border-amber-300 w-full"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3 flex flex-col gap-1">
          <label htmlFor="mileage" className="text-sm">
            Mileage
          </label>
          <input
            name="mileage"
            id="mileage"
            type="text"
            placeholder="Text mileage"
            value={form.mileage}
            className="input input-warning border border-amber-300 w-full"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3 flex flex-col gap-1">
          <label htmlFor="fuelType" className="text-sm">
            Fuel Type
          </label>
          <input
            name="fuelType"
            id="fuelType"
            type="text"
            placeholder="Text fuel Type"
            value={form.fuelType}
            className="input input-warning border border-amber-300 w-full"
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="bg-amber-500 text-white hover:bg-amber-600 duration-300 cursor-pointer h-9 flex items-center justify-center"
        >
          {editingCar ? "Save" : "Add"}
        </button>
      </form>
    </>
  );
};
