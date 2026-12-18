import axios from 'axios';

type WorldBankResponse = [unknown, Array<{ id: string; name: string }> | null];

export async function consultarNombrePais(codigoPais: string): Promise<string> {
  const { data } = await axios.get<WorldBankResponse>(
    `https://api.worldbank.org/v2/es/country/${encodeURIComponent(codigoPais)}`,
    { params: { format: 'json' }, timeout: 15000 },
  );
  const nombre = data[1]?.[0]?.name;
  if (!nombre) throw new Error(`No se encontró el país ${codigoPais}`);
  return nombre;
}
