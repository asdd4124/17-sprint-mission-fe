import "./FormField.css";

// 라벨 + 입력칸 + 에러 문구 묶음
// as로 입력칸 종류를 고르고("input" · "textarea"), 나머지 props는 입력칸에 그대로 전달
function FormField({ as: Input = "input", label, name, error, ...inputProps }) {
  const errorId = `${name}-error`;

  return (
    <div className="form-field">
      <label className="form-field-label" htmlFor={name}>
        {label}
      </label>
      <Input
        className={`form-field-input ${error ? "form-field-input-error" : ""}`}
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p className="form-field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
