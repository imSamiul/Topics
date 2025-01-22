import { SuperHero } from "../types/SuperHeroTypes";
import style from "./styles/EditSuperHero.module.css";

type EditSuperHeroProps = {
  onUpdateHeroSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  editFormValue: SuperHero;
  onChangeFormValue: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function EditSuperHero({
  onUpdateHeroSubmit,
  editFormValue,
  onChangeFormValue,
}: EditSuperHeroProps) {
  return (
    <form className={style.editForm} onSubmit={onUpdateHeroSubmit}>
      <h2>Edit Name: </h2>
      <div className={style.editInputField}>
        <input
          type="text"
          className={style.input}
          value={editFormValue.name}
          onChange={onChangeFormValue}
          name="name"
        />
        <input
          type="text"
          className={style.input}
          value={editFormValue.alterEgo}
          onChange={onChangeFormValue}
          name="alterEgo"
        />

        <button>Submit</button>
      </div>
    </form>
  );
}

export default EditSuperHero;
