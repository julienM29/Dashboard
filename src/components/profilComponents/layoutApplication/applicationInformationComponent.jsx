import EditIcon from "@mui/icons-material/Edit";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import { useState } from "react";
import EditProfileModal from "./editProfilModal";

function ApplicationInformationComponent({
  prenom,
  nom,
  numero,
  email,
  localisation,
}) {

  const [openEditProfile, setOpenEditProfile] = useState(false);

  return (
    <div className="dark:bg-neutral-300 bg-white rounded-xl shadow-sm p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-gray-800">Informations du profil</h4>
        <button
          className="text-gray-400 hover:text-blue-600 transition cursor-pointer"
          onClick={() => setOpenEditProfile(true)}
        >
          <EditIcon />
        </button>
      </div>

      <p className="text-sm text-gray-400 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias nihil
        ipsam natus perferendis earum unde deserunt dicta ullam.
      </p>

      <div className="space-y-2 text-sm">
        <p className="text-gray-500">
          <span className="font-medium text-gray-800">Identité :</span> {prenom}{" "}
          {nom}
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-800">Mobile :</span> {numero}
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-800">Email :</span> {email}
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-800">Localisation :</span>{" "}
          {localisation}
        </p>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <span className="font-medium text-gray-800 text-sm">Social :</span>
        <div className="flex gap-2 text-gray-400">
          <FacebookIcon className="text-blue-600 cursor-pointer transition" />
          <XIcon className="text-black cursor-pointer transition" />
          <InstagramIcon className="text-pink-500 cursor-pointer transition" />
        </div>
      </div>
      <EditProfileModal
  open={openEditProfile}
  onClose={() => setOpenEditProfile(false)}
  user={"currentUser"}
  onSave={() => {
    // handle save
    setOpenEditProfile(false);
  }}
/>
    </div>
  );
}

export default ApplicationInformationComponent;
