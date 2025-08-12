import React, { useState, useEffect } from 'react'
import WhatsAppFloatingButton from './WhatsAppFloatingButton'

export default function FlightPriceWatcher(){
  const [from,setFrom]=useState('')
  const [to,setTo]=useState('')
  const [outDate,setOutDate]=useState('')
  const [returnDate,setReturnDate]=useState('')
  const [calendar,setCalendar]=useState([])
  const [topDeals,setTopDeals]=useState([])
  const [promotions,setPromotions]=useState([])
  const [randomDeals,setRandomDeals]=useState([])
  const [loading,setLoading]=useState(false)
  const [cart,setCart]=useState(()=>{
    try{ return JSON.parse(localStorage.getItem('vm_cart')||'[]'); }catch(e){return []}
  })

  useEffect(()=>{
    fetch('/api/promos').then(r=>r.json()).then(setPromotions).catch(()=>{});
    fetch('/api/random').then(r=>r.json()).then(setRandomDeals).catch(()=>{});
  },[])

  useEffect(()=>{ localStorage.setItem('vm_cart', JSON.stringify(cart)); },[cart])

  async function search(e){
    if(e) e.preventDefault();
    setLoading(true)
    try{
      const q = new URLSearchParams({from,to,outDate,returnDate}).toString();
      const res = await fetch(`/api/search?${q}`)
      const json = await res.json()
      setCalendar(json.calendar||[])
      setTopDeals(json.topDeals||[])
    }catch(err){ console.error(err) }
    setLoading(false)
  }

  function addToCart(item){
    setCart(prev => [...prev, item])
  }

  function sendCartWhatsApp(){
    if(cart.length===0){ alert('Carrinho vazio'); return; }
    const lines = ['Olá! Quero comprar estas passagens:',''];
    let total = 0;
    cart.forEach((c,i)=>{
      lines.push(`${i+1}️⃣ ${c.from} → ${c.to}`);
      if(c.outDate || c.returnDate){
        lines.push(`Ida: ${c.outDate || '-'} | Volta: ${c.returnDate || '-'}`);
      }
      lines.push(`Companhia: ${c.airline || '-'}`);
      lines.push(`Preço: R$ ${c.price}`);
      lines.push('');
      total += Number(c.price||0);
    });
    lines.push(`Total: R$ ${total.toFixed(2)}`);
    const text = encodeURIComponent(lines.join('\n'));
    const phone = '551981276736';
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, '_blank');
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold">Voo Mais Barato</h1>
            <p className="text-sm text-slate-600">Monitore preços e encontre promoções.</p>
          </div>
        </header>

        <form onSubmit={search} className="bg-white shadow rounded-2xl p-4 mb-4">
          <div className="grid md:grid-cols-4 gap-3">
            <input value={from} onChange={(e)=>setFrom(e.target.value)} placeholder="Origem (GRU)" className="p-2 border rounded" />
            <input value={to} onChange={(e)=>setTo(e.target.value)} placeholder="Destino (MVD)" className="p-2 border rounded" />
            <input type="date" value={outDate} onChange={(e)=>setOutDate(e.target.value)} className="p-2 border rounded" />
            <input type="date" value={returnDate} onChange={(e)=>setReturnDate(e.target.value)} className="p-2 border rounded" />
          </div>
          <div className="flex gap-2 mt-3">
            <button className="px-4 py-2 bg-sky-600 text-white rounded">{loading? 'Buscando...' : 'Buscar'}</button>
            <button type="button" onClick={()=>{setFrom('');setTo('');setOutDate('');setReturnDate('')}} className="px-4 py-2 border rounded">Limpar</button>
          </div>
        </form>

        <section className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Calendário</h2>
            {calendar.length===0 ? <div className="text-slate-500">Faça uma busca para preencher o calendário.</div> : (
              <div className="grid grid-cols-7 gap-2">
                {calendar.map((d)=> (
                  <div key={d.day} className="border rounded p-2 text-sm">
                    <div className="font-medium">{d.day}</div>
                    <div className="text-xs text-slate-600">R$ {d.price}</div>
                  </div>
                ))}
              </div>
            )}

            <h3 className="mt-4 font-semibold">Melhores ofertas</h3>
            <div className="grid md:grid-cols-3 gap-2 mt-2">
              {topDeals.map(t=> (
                <div key={t.id} className="border rounded p-2">
                  <div className="font-medium">{t.from} → {t.to}</div>
                  <div className="text-sm">{t.airline || ''}</div>
                  <div className="font-bold mt-1">R$ {t.price}</div>
                  <button onClick={()=>addToCart(t)} className="mt-2 px-3 py-1 bg-green-600 text-white rounded">Adicionar ao carrinho</button>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Promoções</h3>
            {promotions.map(p=> (
              <div key={p.id} className="border rounded p-2 mb-2">
                <div className="font-medium">{p.route}</div>
                <div className="text-sm">{p.note}</div>
                <div className="font-bold">R$ {p.price}</div>
                <button onClick={()=>addToCart({id:p.id,from:(p.route||'').split('↔︎')[0]||'',to:(p.route||'').split('↔︎')[1]||'',price:p.price,airline:'Promo'})} className="mt-2 px-3 py-1 bg-green-600 text-white rounded">Adicionar ao carrinho</button>
              </div>
            ))}

            <h4 className="mt-4 font-semibold">Passagens aleatórias</h4>
            {randomDeals.map(r=> (
              <div key={r.id} className="border rounded p-2 mb-2">
                <div className="font-medium">{r.from} → {r.to}</div>
                <div className="font-bold">R$ {r.price}</div>
                <button onClick={()=>addToCart(r)} className="mt-2 px-3 py-1 bg-green-600 text-white rounded">Adicionar ao carrinho</button>
              </div>
            ))}

            <div className="mt-4">
              <h4 className="font-semibold">Carrinho ({cart.length})</h4>
              <div className="space-y-2 mt-2">
                {cart.map((c,i)=>(
                  <div key={i} className="border p-2 rounded">
                    <div className="text-sm font-medium">{c.from} → {c.to}</div>
                    <div className="text-xs">R$ {c.price}</div>
                  </div>
                ))}
                <button onClick={sendCartWhatsApp} className="mt-3 w-full px-4 py-2 bg-green-600 text-white rounded">Comprar pelo WhatsApp</button>
              </div>
            </div>

          </aside>
        </section>

        <footer className="mt-6 text-sm text-slate-500">Integre adapters Amadeus/Skyscanner no backend e esteja pronto para produção.</footer>
      </div>

    <WhatsAppFloatingButton phone="551981276736"/>
    </main>
  )
}
