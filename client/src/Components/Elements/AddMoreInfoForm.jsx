import React, {useState, useContext} from 'react';
import { AuthContext } from "@hooks/useContext";
import { useNavigate } from "react-router-dom";
import Button from '@elements/Button';
import Select from 'react-select';

export default function AddMoreInfoForm({showForm=true, setShowForm}){
    const { user, loading } = useContext(AuthContext);
    const [data, setData] =useState({})
    const [userAddress, setUserAddress] = useState({});
    const [image, setImage] = useState([
      { value: "imgProfileDef", label: "Default" },
      { value: "imgProfile1", label: "Sherlock Holmes" },
      { value: "imgProfile2", label: "One Piece - Luffy" },
      { value: "imgProfile3", label: "Fairy Tail" },
      { value: "imgProfile4", label: "Asta" },
      { value: "imgProfile5", label: "Ichigo" },
      { value: "imgProfile6", label: "Urahara" },
      { value: "imgProfile7", label: "Naruto" },      
      { value: "imgProfile8", label: "Naruto - Akatuski" },
      { value: "imgProfile9", label: "Nana & Hachi" },
      { value: "imgProfile10", label: "Strawberry glass" },
      { value: "imgProfile11", label: "Strawberry glass pink" },
      { value: "imgProfile12", label: "Sawako" },
      { value: "imgProfile13", label: "Sawako anime" },
      { value: "imgProfile14", label: "Jujutsu Kaisen" },
    ]);
     const navigate = useNavigate();

    const handlerAddInfo = async () => {
        try {
            let payload = {};

            // birthday
            if (data.birthday) {
            payload.birthday = new Date(data.birthday).toISOString();
            }

            // image
            if (data.image) {
            payload.image = data.image;
            }

            // userAddress
            let addressPayload = {};
            if (userAddress.address) addressPayload.address = userAddress.address;
            if (userAddress.city) addressPayload.city = userAddress.city;
            if (userAddress.country) addressPayload.country = userAddress.country;
            if (userAddress.zipcode) addressPayload.zipcode = userAddress.zipcode;

            if (Object.keys(addressPayload).length > 0) {
            payload.userAddress = addressPayload;
            }

            // console.log("Payload:", payload);

            const response = await fetch(`http://127.0.0.1:8000/users/${user.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/merge-patch+json",
                    "Accept": "application/ld+json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
            throw new Error(`Erreur serveur: ${response.status}`);
            }

            const updatedUser = await response.json();
            // console.log("User updated:", updatedUser);
            setShowForm(false);
            navigate('/');
        } catch (err) {
            console.error("Error updating user:", err);
        }
    };


    if(showForm){
        return (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
            <div className="bg-white flex flex-col items-center justify-center gap-3 rounded-xl shadow-lg p-8 w-full max-w-sm ">
              <h2>Ajouter plus d'informations</h2>
              <div>
                <label>
                  Date de naissance
                  <input
                    type="date"
                    onChange={(e) => {
                      setData((prev) => ({
                        ...prev,
                        birthday: e.target.value,
                      }));
                    }}
                    className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                  />
                </label>
                <label>
                  Image:
                  <Select
                    name="image"
                    label="Image"
                    isMulti={false}
                    options={image}
                    onChange={(selectedOption) => {
                      const value = selectedOption?.value;
                      setData((prev) => ({ ...prev, image: value }));
                    }}
                  />
                </label>
                <label>
                  Adresse :
                  <input
                    type="text"
                    onChange={(e) => {
                      setUserAddress((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }));
                    }}
                    className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                    placeholder="999 rue Doctor Stone"
                  />
                </label>
                <label>
                  Ville:
                  <input
                    type="text"
                    onChange={(e) => {
                      setUserAddress((prev) => ({
                        ...prev,
                        city: e.target.value,
                      }));
                    }}
                    className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                    placeholder="Paris"
                  />
                </label>
                <label>
                  Pays:
                  <input
                    type="text"
                    onChange={(e) => {
                      setUserAddress((prev) => ({
                        ...prev,
                        country: e.target.value,
                      }));
                    }}
                    className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                    placeholder="France"
                  />
                </label>
                <label>
                  Code postal:
                  <input
                    type="text"
                    onChange={(e) => {
                      setUserAddress((prev) => ({
                        ...prev,
                        zipcode: e.target.value,
                      }));
                    }}
                    className="w-full mb-3 p-2 text-black border-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-2xl bg-white"
                    minLength="5"
                    maxLength="5"
                    placeholder="94000"
                  />
                </label>
                <Button btnTitle={"Ajouter"} btnHandler={handlerAddInfo} />
              </div>
            </div>
          </div>
        );
    }
}
