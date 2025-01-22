import { SuperHero } from "../types/SuperHeroTypes";

import { Link } from "react-router-dom";

import { useSuperHeroesData } from "../services/queries";
import style from "./RQSuperHeroes.module.css";
import React, { useState } from "react";
import {
  useCreateSuperHero,
  useDeleteSuperHero,
  useUpdateHeroName,
} from "../services/mutation";
import AddSuperHero from "./AddSuperHero";
import EditSuperHero from "./EditSuperHero";

export type SuperHeroesResponse = {
  data: SuperHero[];
};

function RQSuperHeroesPage() {
  // const [pull, setPull] = useState<number | false>(3000);
  const [formValue, setFormValue] = useState<SuperHero>({} as SuperHero);
  const [showEditField, setShowEditField] = useState(false);
  const [editFormValue, setEditFormValue] = useState({} as SuperHero);

  const superHeroList = useSuperHeroesData();

  const createSuperHero = useCreateSuperHero();
  const editUpdateHeroName = useUpdateHeroName();
  const deleteSuperHero = useDeleteSuperHero();

  // creating super hero
  function handleInputValue(event: React.ChangeEvent<HTMLInputElement>) {
    const name = event.target.name;
    const value = event.target.value;
    setFormValue((prev) => ({ ...prev, [name]: value }));
  }
  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createSuperHero.mutate(formValue);
    setFormValue({} as SuperHero);
  }
  // editing super hero
  function handleEditClick(hero: SuperHero) {
    setShowEditField(true);
    setEditFormValue(hero);
  }
  function updateHeroDetails(event: React.ChangeEvent<HTMLInputElement>) {
    const name = event.target.name;
    const value = event.target.value;
    setEditFormValue((prev) => ({ ...prev, [name]: value }));
  }
  function handleUpdateHeroSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowEditField(false);
    editUpdateHeroName.mutate({ ...editFormValue });
  }
  // delete super hero
  function handleDeleteSuperHero(id: string) {
    console.log("id", id);

    deleteSuperHero.mutate(id);
  }

  return (
    <div>
      <h2>
        React Query Super Heroes Page. Fetching Status:
        {superHeroList.fetchStatus}
        is fetching or in idle mode
      </h2>
      {/* fetchStatus checks if my query function */}
      <p>Query data status: {superHeroList.status}</p>
      {/* status shows if the data is fetch successfully or not */}
      <AddSuperHero
        onFormSubmit={handleFormSubmit}
        onInputValueChange={handleInputValue}
        formValue={formValue}
        createSuperHero={createSuperHero}
      />
      {showEditField && (
        <EditSuperHero
          onUpdateHeroSubmit={handleUpdateHeroSubmit}
          editFormValue={editFormValue}
          onChangeFormValue={updateHeroDetails}
        />
      )}
      <div className={style.chart}>
        <div className={`${style.box} ${style.boxTitle}`}>ID</div>
        <div className={`${style.box} ${style.boxTitle}`}>Name</div>
        <div className={`${style.box} ${style.boxTitle}`}>Alter Ego</div>
        <div className={`${style.box} ${style.boxTitle}`}>Edit</div>
        {superHeroList.data?.data.map((hero: SuperHero, index: number) => {
          return (
            <React.Fragment key={index}>
              <div className={style.box}>{hero.id}</div>
              <div className={style.box}>
                <Link to={hero.id}>{hero.name}</Link>
              </div>
              <div className={style.box}>{hero.alterEgo}</div>
              <div className={style.box}>
                <button onClick={() => handleEditClick(hero)}>Edit</button>
                <button onClick={() => handleDeleteSuperHero(hero.id)}>
                  Delete
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {/* {data?.map((hero: string, index: number) => {
        return <div key={index}>{hero}</div>;
      })} */}
      {/* <button onClick={() => refetch()}>Fetch Super Heroes</button> */}
    </div>
  );
}

export default RQSuperHeroesPage;
