export default function FormField({ label, name, error, options, ...props }) {
  const Control = options ? 'select' : 'input';

  return (
    <label className="field">
      {label}
      <Control name={name} aria-invalid={Boolean(error)} {...props}>
        {options && (
          <>
            <option value="">Selecciona una opción</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </>
        )}
      </Control>
      {error && <span className="error" role="alert">{error}</span>}
    </label>
  );
}
