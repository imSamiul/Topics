import style from "./styles/AddSuperHero.module.css";

type AddSuperHeroProps = {
  onFormSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onInputValueChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  formValue: {
    id?: string;
    name?: string;
    alterEgo?: string;
  };
  createSuperHero: {
    isPending: boolean;
  };
};

function AddSuperHero({
  onFormSubmit,
  onInputValueChange,
  formValue,
  createSuperHero,
}: AddSuperHeroProps) {
  return (
    <form className={style.addSuperHero} onSubmit={onFormSubmit}>
      <input
        type="text"
        placeholder="Id"
        onChange={onInputValueChange}
        value={formValue.id || ""}
        name="id"
        className={style.input}
      />
      <input
        type="text"
        placeholder="Name"
        onChange={onInputValueChange}
        value={formValue.name || ""}
        name="name"
        className={style.input}
      />
      <input
        type="text"
        placeholder="Alter Ego"
        onChange={onInputValueChange}
        value={formValue.alterEgo || ""}
        name="alterEgo"
        className={style.input}
      />
      <button disabled={createSuperHero.isPending}>
        {createSuperHero.isPending ? "Creating..." : "Create Hero"}
      </button>
    </form>
  );
}

export default AddSuperHero;
