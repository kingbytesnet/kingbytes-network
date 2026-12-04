import { EMAIL, PHONE } from '../data.js'

const TOC = [
  { id: 'responsable', label: 'Responsable del tratamiento' },
  { id: 'alcance', label: 'Canales de Kingbytes y asistentes de clínicas' },
  { id: 'datos', label: 'Datos que tratamos' },
  { id: 'finalidades', label: 'Finalidades' },
  { id: 'asistente', label: 'Asistente automatizado' },
  { id: 'encargados', label: 'Encargados y transmisión internacional' },
  { id: 'conservacion', label: 'Conservación' },
  { id: 'derechos', label: 'Sus derechos' },
  { id: 'ejercer', label: 'Cómo ejercer sus derechos' },
  { id: 'sitio', label: 'Este sitio web' },
  { id: 'vigencia', label: 'Vigencia' },
]

export default function Privacy() {
  return (
    <section className="section legal">
      <div className="container">
        <article className="legal__body">
          <span className="eyebrow">Legal</span>
          <h1>Aviso de privacidad y política de tratamiento de datos</h1>
          <p className="legal__meta">Vigente desde el 1 de diciembre de 2026</p>
          <p>
            Este documento se redacta conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013
            (compilado en el Decreto 1074 de 2015). Explica quién trata sus datos personales, para
            qué, por cuánto tiempo y cómo puede ejercer sus derechos cuando usted escribe a
            Kingbytes Network o visita este sitio.
          </p>

          <nav className="legal__toc" aria-label="Contenido del aviso">
            <strong>Contenido</strong>
            <ol>
              {TOC.map((t) => (
                <li key={t.id}><a href={'#' + t.id}>{t.label}</a></li>
              ))}
            </ol>
          </nav>

          <h2 id="responsable">1. Responsable del tratamiento</h2>
          <p>
            Kingbytes Network, nombre comercial de Deivid Ernesto Vega Cepeda, persona natural, con
            domicilio en Bogotá, Colombia, es la responsable del tratamiento de los datos
            personales descritos en este aviso.
          </p>
          <ul>
            <li>Correo para temas de datos personales: <a href={'mailto:' + EMAIL}>{EMAIL}</a></li>
            <li>WhatsApp: <a href="https://wa.me/573150993050">{PHONE}</a></li>
          </ul>

          <h2 id="alcance">2. Canales de Kingbytes y asistentes de clínicas</h2>
          <p>Es importante distinguir dos situaciones:</p>
          <ul>
            <li>
              <strong>(a) Canales propios de Kingbytes</strong>: este sitio web, el WhatsApp de
              Kingbytes (+57 315 099 3050) y el Messenger e Instagram de Kingbytes. Aquí
              Kingbytes Network es la <strong>responsable</strong> del tratamiento y este aviso
              aplica por completo.
            </li>
            <li>
              <strong>(b) Asistentes desplegados para clínicas clientes</strong>: cuando usted
              escribe al asistente de una clínica, la clínica es la responsable del tratamiento
              de sus datos y Kingbytes actúa solo como <strong>encargado</strong>, en virtud de un
              contrato de transmisión de datos con la clínica. En ese caso, consulte el aviso de
              privacidad de la propia clínica.
            </li>
          </ul>

          <h2 id="datos">3. Datos que tratamos</h2>
          <p>
            Cuando usted nos escribe por WhatsApp, Messenger o Instagram, o interactúa con nuestro
            asistente, o nos contacta desde este sitio web, tratamos únicamente:
          </p>
          <ul>
            <li>Su nombre, tal como lo comparte o aparece en su perfil.</li>
            <li>Su número de teléfono o el identificador de su cuenta en la red social.</li>
            <li>El contenido de los mensajes que usted nos envía y las respuestas que recibe.</li>
            <li>Su correo electrónico, solo si usted decide dárnoslo para coordinar una demostración.</li>
          </ul>
          <p>
            <strong>No le pedimos ni necesitamos datos sensibles</strong>, como datos de salud,
            biométricos, origen racial, orientación sexual o convicciones. Le pedimos no
            compartirlos por estos canales. Usted no está obligado a suministrar datos
            sensibles. Si los envía, los conservaremos únicamente durante el periodo de
            retención de 90 días de las conversaciones, no los usaremos para ninguna finalidad
            y los eliminaremos cuando usted lo solicite.
          </p>

          <h2 id="finalidades">4. Finalidades</h2>
          <p>Usamos sus datos para:</p>
          <ol>
            <li>Responder sus consultas sobre Kingbytes Network y sus servicios.</li>
            <li>Agendar y realizar demostraciones del servicio.</li>
            <li>Hacer seguimiento comercial a su solicitud, con su consentimiento previo, expreso e informado. Puede retirarlo cuando quiera.</li>
            <li>Atender consultas, reclamos y solicitudes sobre sus datos personales.</li>
            <li>Mantener la seguridad del servicio y cumplir obligaciones legales.</li>
          </ol>
          <p>No vendemos sus datos ni los usamos para finalidades distintas a las anteriores.</p>

          <h2 id="asistente">5. Asistente automatizado</h2>
          <p>
            Un asistente automatizado con inteligencia artificial responde sus mensajes. Usted
            puede pedir en cualquier momento hablar con una persona y una persona de Kingbytes
            Network podrá tomar la conversación. Las respuestas del asistente son informativas y
            no constituyen asesoría legal, médica ni financiera.
          </p>

          <h2 id="encargados">6. Encargados y transmisión internacional</h2>
          <p>
            Para operar el servicio contamos con proveedores tecnológicos que tratan datos por
            cuenta nuestra, siguiendo nuestras instrucciones. Algunos están fuera de Colombia, por
            lo que sus datos pueden ser transmitidos y almacenados en otros países:
          </p>
          <ul>
            <li><strong>Meta Platforms</strong> (WhatsApp, Messenger e Instagram): canal de mensajería.</li>
            <li><strong>Proveedor del modelo de lenguaje</strong> (IA): procesa el texto de los mensajes para generar respuestas. Los mensajes son procesados por proveedores de modelos de IA para generar las respuestas. Seleccionamos proveedores y configuraciones que no usen las conversaciones de los clientes para entrenar sus modelos en el servicio de producción; no ofrecemos garantías más allá de eso.</li>
            <li><strong>Cal.com</strong>: agenda de citas y demostraciones.</li>
            <li><strong>n8n</strong> (autoalojado): automatización de los flujos del servicio.</li>
            <li><strong>Cloudflare</strong>: infraestructura de procesamiento y seguridad.</li>
            <li><strong>GitHub Pages</strong>: alojamiento de este sitio web.</li>
          </ul>
          <p>
            Al escribirnos, usted autoriza esta transmisión, que realizamos con proveedores que
            ofrecen niveles adecuados de protección.
          </p>

          <h2 id="conservacion">7. Conservación</h2>
          <ul>
            <li>Conversaciones de chat: se conservan <strong>90 días</strong> y luego se eliminan.</li>
            <li>Datos de contacto comercial: se conservan mientras dure la relación comercial con usted y se eliminan cuando termine o cuando usted lo solicite.</li>
          </ul>

          <h2 id="derechos">8. Sus derechos como titular</h2>
          <p>De acuerdo con la Ley 1581 de 2012, usted tiene derecho a:</p>
          <ul>
            <li>Conocer y acceder en forma gratuita a los datos que tenemos sobre usted.</li>
            <li>Actualizarlos y rectificarlos.</li>
            <li>Solicitar la supresión de sus datos.</li>
            <li>Revocar la autorización que nos dio.</li>
            <li>Solicitar prueba de la autorización otorgada.</li>
            <li>Ser informado sobre el uso que se ha dado a sus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley, una vez agotado el trámite ante nosotros.</li>
          </ul>

          <h2 id="ejercer">9. Cómo ejercer sus derechos</h2>
          <p>
            Escríbanos a <a href={'mailto:' + EMAIL}>{EMAIL}</a> indicando su nombre, el número o
            cuenta desde el que nos escribió y lo que solicita. Responderemos:
          </p>
          <ul>
            <li><strong>Consultas:</strong> en máximo 10 días hábiles.</li>
            <li><strong>Reclamos</strong> (actualización, rectificación, supresión o revocatoria): en máximo 15 días hábiles.</li>
          </ul>
          <p>
            Si no podemos responder dentro de ese plazo, se lo informaremos antes de que venza,
            con los motivos. La ley permite prorrogar las consultas hasta por 5 días hábiles
            adicionales y los reclamos hasta por 8 días hábiles adicionales.
          </p>
          <p>
            <strong>Menores de edad.</strong> Nuestros servicios no están dirigidos a menores de
            edad. Los datos de menores solo se tratan por medio de su representante legal.
          </p>

          <h2 id="sitio">10. Este sitio web</h2>
          <p>
            Este sitio no usa cookies ni herramientas de analítica o seguimiento. Solo guarda en el
            almacenamiento local de su navegador (localStorage) su preferencia de tema claro u
            oscuro. Esa información no sale de su dispositivo.
          </p>

          <h2 id="vigencia">11. Vigencia y cambios</h2>
          <p>
            Este aviso rige desde el <time dateTime="2026-12-01">1 de diciembre de 2026</time>.
            Si lo modificamos, publicaremos la nueva versión en esta página con su fecha.
          </p>
        </article>
      </div>
    </section>
  )
}
