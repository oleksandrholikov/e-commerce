import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@hooks/useContext";

export default function DropDown() {
  const navigate = useNavigate();
  const { user, userLogOut } = useContext(AuthContext);

  if (!user.username) {
    return (
      <div>
        <div className="flex flex-col dropDownProfile z-[5] right-[10px]">
          <ul className="flex flex-col text-center">
            <li
              onClick={() => {
                navigate("/inscription");
              }}
            >
              Créer un compte
            </li>
            <li
              onClick={() => {
                navigate("/connexion");
              }}
            >
              Se connecter
            </li>
          </ul>
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex flex-col dropDownProfile z-[5] right-[10px]">
        <ul className="flex flex-col text-center">
          <li
            onClick={() => {
              navigate("/profile");
            }}
          >
            Profile
          </li>
          <li
            onClick={() => {
              userLogOut();
              navigate("/");
            }}
          >
            Se déconnecter
          </li>
        </ul>
      </div>
    );
  }
}
