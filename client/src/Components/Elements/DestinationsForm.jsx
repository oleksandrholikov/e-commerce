import React, { useEffect, useState } from "react";
import Button from "@elements/Button";
import Close from "@assets/Icone/icon-cross.png";
import IconDelete from "@assets/Icone/icon-delete.png";
import IconAdd from "@assets/Icone/icon-add.png";

export default function DestinationsForm({ close }) {
  const [countries, setCountries] = useState({});
  const [addCountry, setAddCountry] = useState({
    name: "",
    freeFrom: null,
    extraChargePerKg: null,
    estimatedDays: "",
    none_user_total: null,
  });
  const [deletedCountry, setDeletedCountry] = useState({});

  function showCountries() {
    fetch("http://localhost:8000/whitelist_countries", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setCountries(data.member);
        console.log(deletedCountry);

        // const errMsg = setTimeout(setDeletedCountry({}), 10000)
        // clearTimeout(errMsg)
      })
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    showCountries();
  }, [addCountry, deletedCountry]);

  console.log("Countries data:", countries);

  const handleForm = (e) => {
    setAddCountry((prev) => ({
      ...prev,
      [`${e.target.name}`]: e.target.value,
    }));
  };

  function createCountry(addCountry) {
    fetch("http://localhost:8000/whitelist_countries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(addCountry),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setAddCountry({
          name: "",
          freeFrom: null,
          extraChargePerKg: null,
          estimatedDays: "",
          none_user_total: null,
        });
      })
      .catch((err) => console.error(err));
  }

  console.log(addCountry);

  function deleteCountry(countryID) {
    console.log(countryID);
    fetch(`http://localhost:8000/whitelist_countries/${countryID.toString()}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (res.ok) {
          console.log(res);
          // setDeletedCountry({
          //     'status': res.status,
          // })
          return res.json();
        }
      })
      .then((data) => {
        setDeletedCountry({ data });
      })
      .catch((err) => console.error(err));

    fetch(`http://localhost:8000/whitelist_countries/${countryID.toString()}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (res.ok) {
          console.log("Deleted successfully");
          setDeletedCountry((prev) => ({ ...prev, deleteStatus: res.status }));
        }
      })
      .then((data) => {
        if (data) {
          console.log(data);
        }
      })
      .catch((err) => console.error(err));
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-10 flex items-center justify-center">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center gap-3 bg-white rounded-xl shadow-lg p-8 max-w-[500px] w-full z-10">
        <div className="flex items-center justify-between w-full">
          <h2>Gérer les destinations</h2>
          <img
            src={Close}
            alt="close this form"
            className="self-end hover:cursor-pointer hover:scale-110 w-7"
            onClick={() => close("")}
          />
        </div>
        {countries.length && (
          <>
            {deletedCountry.deleteStatus == 204 && (
              <p className="bg-red-400 text-white w-full text-center p-1">
                {deletedCountry.data?.name || "Le pays"} a été supprimé(e) des pays destinataires
              </p>
            )}
            <table className="w-full text-center">
              <thead>
                <tr>
                  <th className="px-1">Pays</th>
                  <th className="px-1">Livré dans</th>
                  <th className="px-1">Gratuit dès</th>
                  <th className="px-1">+ de 1 kg</th>
                  <th className="px-1">Montant max</th>
                  <th className="px-1 min-w-10"></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="w-1/5">
                    <label htmlFor="name">
                      <input
                        className="w-full mb-3 py-1 px-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl bg-white"
                        placeholder="Italie"
                        type="text"
                        name="name"
                        value={addCountry.name}
                        onChange={handleForm}
                      />
                    </label>
                  </td>
                  <td className="w-1/5">
                    <label htmlFor="estimatedDates">
                      <input
                        className="w-full mb-3 py-1 px-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl bg-white"
                        placeholder="3 - 5 jours"
                        type="string"
                        name="estimatedDays"
                        value={addCountry.estimatedDays}
                        onChange={handleForm}
                      />
                    </label>
                  </td>
                  <td className="w-1/5">
                    <label htmlFor="freeFrom">
                      <input
                        className="w-full mb-3 py-1 px-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl bg-white"
                        placeholder="35"
                        type="number"
                        name="freeFrom"
                        value={addCountry.freeFrom ?? null}
                        onChange={(e) => {
                          setAddCountry((prev) => ({
                            ...prev,
                            [`${e.target.name}`]: parseInt(e.target.value),
                          }));
                        }}
                      />
                    </label>
                  </td>
                  <td className="w-1/5">
                    <label htmlFor="extraChargePerKg">
                      <input
                        className="w-full mb-3 py-1 px-2 text-black  border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl bg-white"
                        placeholder="0.5"
                        type="text"
                        name="extraChargePerKg"
                        value={addCountry.extraChargePerKg ?? ""}
                        onChange={(e) => {
                          setAddCountry((prev) => ({
                            ...prev,
                            [`${e.target.name}`]: parseFloat(e.target.value),
                          }));
                        }}
                      />
                    </label>
                  </td>
                  <td className="w-1/5">
                    <label htmlFor="none_user_total">
                      <input
                        className="w-full mb-3 py-1 px-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl bg-white"
                        placeholder="Montant max"
                        type="number"
                        name="noneUserTotal"
                        value={addCountry.noneUserTotal ?? ""}
                        onChange={(e) =>
                          setAddCountry((prev) => ({
                            ...prev,
                            noneUserTotal: parseFloat(e.target.value),
                          }))
                        }
                      />
                    </label>
                  </td>
                  <td>
                    <button
                      className="mb-3 w-full p-1 hover:scale-110 active:bg-amber-200"
                      onClick={(e) => {
                        createCountry(addCountry);
                      }}
                    >
                      <img src={IconAdd} alt="ajouter destination" />
                    </button>
                  </td>
                </tr>
                {countries.map((country) => {
                  return (
                    <tr key={country.id} className="hover:bg-gray-100">
                      <td>{country.name}</td>
                      <td>{country.estimatedDays}</td>
                      <td>{country.freeFrom}€</td>
                      <td>
                        {" "}
                        {country.extraChargePerKg
                          ? `${country.extraChargePerKg}€ /kg`
                          : "/"}
                      </td>

                      <td>
                        {country.noneUserTotal != null
                          ? `${country.noneUserTotal}€`
                          : "0"}
                      </td>
                      <td>
                        <button
                          className="w-full p-1 hover:scale-110 active:bg-amber-400"
                          value={country.id}
                          onClick={(e) => {
                            deleteCountry(country.id);
                          }}
                        >
                          <img
                            src={IconDelete}
                            alt="Suprimer destination icon"
                          />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
