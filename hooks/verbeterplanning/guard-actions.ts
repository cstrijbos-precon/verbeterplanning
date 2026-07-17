/** Vervangt elke actiefunctie door een no-op met een melding zolang canEdit false is; andere waarden (zoals save-status) blijven ongewijzigd. */
export function guardActions<T extends Record<string, unknown>>(actions: T, canEdit: boolean): T {
  if (canEdit) return actions;

  const guarded = {} as T;
  for (const key of Object.keys(actions) as (keyof T)[]) {
    const value = actions[key];
    if (typeof value === "function") {
      guarded[key] = ((..._args: unknown[]) => {
        window.alert("Log in om te kunnen bewerken.");
        return Promise.resolve();
      }) as T[keyof T];
    } else {
      guarded[key] = value;
    }
  }
  return guarded;
}
