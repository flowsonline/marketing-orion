
import { getBase } from '../../lib/shotstack';

export default async function handler(req, res){
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'id required' });
  const { host, env } = getBase();
  const url = `${host}/edit/${env}/render/${id}`;
  const r = await fetch(url, { headers: { 'x-api-key': process.env.SHOTSTACK_API_KEY || '' } });
  if (!r.ok){ return res.status(500).json({ error: 'status error', status: r.status, text: await r.text() }); }
  const data = await r.json();
  const status = data?.response?.status || data?.status || 'unknown';
  const urlOut = data?.response?.url || data?.url || data?.data?.output?.url || null;
  res.status(200).json({ status, url: urlOut, raw: data });
}
