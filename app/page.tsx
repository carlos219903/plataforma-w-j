'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function Home() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [enviado, setEnviado] = useState(false)

  const formRef = useRef<HTMLDivElement>(null)

  const searchParams = useSearchParams()
  const clienteId = searchParams.get('cliente_id') || '206a762e-1038-4624-8772-ab4b9cd8b068'

  useEffect(() => {
    async function registrarVisita(){
      await supabase.from('visitas').insert([
        {
          pagina: window.location.href,
          cliente_id: clienteId
        }
      ])
    }
    registrarVisita()
  }, [clienteId])

  function irFormulario(){
    formRef.current?.scrollIntoView({ behavior:'smooth' })
  }

  async function enviarLead(){

    const { error } = await supabase
      .from('leads')
      .insert([
        {
          name,
          email,
          phone,
          message,
          web_origen: 'miweb',
          cliente_id: clienteId
        }
      ])

    if(error){
      alert('Error')
    } else {
      setEnviado(true)

      setName('')
      setEmail('')
      setPhone('')
      setMessage('')

      setTimeout(()=>{
        setEnviado(false)
      },3000)
    }
  }

  return (

    <div style={{fontFamily:'sans-serif'}}>

      {/* 🔵 HEADER */}
      <div style={{
        backgroundColor:'#0a2540',
        padding:'0 40px',
        color:'white',
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        height:70   // 🔥 altura fija
      }}>

        {/* 🔥 LOGO CONTROLADO */}
        <div style={{
  fontSize:34,
  fontWeight:900,
  letterSpacing:3,
  background:'linear-gradient(90deg, #ffffff, #a0c4ff)',
  WebkitBackgroundClip:'text',
  color:'transparent'
}}>
  W
</div>

        {/* 📞 WHATSAPP */}
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            style={{width:22}}
          />
          <span>+34 672 44 51 88</span>
        </div>

      </div>

      {/* 🧠 HERO */}
      <div style={{
        backgroundImage:'url(https://images.unsplash.com/photo-1518770660439-4636190af475)',
        backgroundSize:'cover',
        backgroundPosition:'center',
        color:'white',
        padding:'80px 40px'
      }}>

        <div style={{maxWidth:600}}>

          <h1>Trabajamos con miles de negocios</h1>

          <p>
            Creamos webs que generan contactos reales cada semana<br/>
            y hacemos marketing para tu empresa
          </p>

          <button
            onClick={irFormulario}
            style={{
              padding:'12px 20px',
              marginTop:20,
              backgroundColor:'#0070f3',
              color:'white',
              border:'none',
              cursor:'pointer'
            }}
          >
            Quiero más clientes
          </button>

        </div>
      </div>

      {/* 📊 BENEFICIOS */}
      <div style={{
        padding:'40px',
        textAlign:'center',
        backgroundColor:'#0070f3',
        color:'white'
      }}>

        <h2>¿Qué conseguimos?</h2>

        <p>✔ Más llamadas</p>
        <p>✔ Más ventas</p>
        <p>✔ Sin depender de redes sociales</p>
        <p>✔ Gestionamos tu marketing de forma profesional</p>

      </div>

      {/* 🧠 DESCRIPCIÓN */}
      <div style={{
        padding:'40px',
        maxWidth:700,
        margin:'auto',
        textAlign:'center'
      }}>

        <p style={{fontSize:18, lineHeight:1.6}}>
          Diseñamos y desarrollamos páginas web con tecnología avanzada orientada a resultados,
          enfocadas en la captación de clientes reales para tu negocio.
          <br/><br/>
          No solo creamos tu web, implementamos sistemas de marketing digital que trabajan por ti,
          permitiéndote gestionar los contactos que entran, aumentar tus ventas y posicionarte
          de forma sólida en internet para que más clientes te encuentren.
        </p>

      </div>

      {/* 🖼️ IMAGEN */}
      <div style={{
        display:'flex',
        justifyContent:'center',
        padding:'30px'
      }}>
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="Empresarios"
          style={{
            width:'100%',
            maxWidth:700,
            borderRadius:10
          }}
        />
      </div>

      {/* 📩 FORMULARIO */}
      <div
        ref={formRef}
        style={{
          padding:'40px',
          maxWidth:500,
          margin:'auto',
          border:'2px solid #0070f3',
          borderRadius:10,
          backgroundColor:'#0070f3'
        }}
      >

        <h3 style={{color:'white'}}>Déjanos tus datos</h3>

        {enviado && (
          <div style={{
            backgroundColor:'#4CAF50',
            color:'white',
            padding:10,
            marginBottom:15,
            textAlign:'center',
            borderRadius:5
          }}>
            Formulario enviado
          </div>
        )}

        <input
          placeholder="Nombre"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{width:'100%', padding:10, backgroundColor:'white'}}
        />

        <br/><br/>

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{width:'100%', padding:10, backgroundColor:'white'}}
        />

        <br/><br/>

        <input
          placeholder="Teléfono"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          style={{width:'100%', padding:10, backgroundColor:'white'}}
        />

        <br/><br/>

        <textarea
          placeholder="¿Qué necesitas? (Opcional)"
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          rows={3}
          style={{
            width:'100%',
            padding:10,
            backgroundColor:'white',
            resize:'none',
            overflow:'hidden'
          }}
          onInput={(e:any)=>{
            e.target.style.height = 'auto'
            e.target.style.height = e.target.scrollHeight + 'px'
          }}
        />

        <br/><br/>

        <button
          onClick={enviarLead}
          style={{
            width:'100%',
            padding:12,
            backgroundColor:'#0a2540',
            color:'white',
            border:'none',
            cursor:'pointer',
            transition:'0.3s',
            borderRadius:5
          }}
          onMouseOver={(e)=> (e.currentTarget.style.backgroundColor = '#163d63')}
          onMouseOut={(e)=> (e.currentTarget.style.backgroundColor = '#0a2540')}
        >
          Quiero clientes
        </button>

      </div>

    </div>

  )
}