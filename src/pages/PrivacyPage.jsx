import React from 'react';
import MetaTags from '@/components/MetaTags';
import MinimalHeader from '@/components/MinimalHeader';
import Footer from '@/components/Footer';

const PrivacyPage = () => {
  return (
    <>
      <MetaTags 
        title="Política de Privacidad | Edwin Hernández"
        description="Criterio independiente sobre gestión de riesgos, estrategia empresarial e historia aplicada. Análisis en tu idioma y sin eufemismos."
        image="https://soyedwin.com/eh-monogram.png"
        url="https://soyedwin.com/privacidad"
        type="website"
      />

      <div className="min-h-screen bg-white text-black font-sans flex flex-col">
        <MinimalHeader />
        
        <main className="flex-grow pt-32 pb-20 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-16 uppercase">
              Aviso de Privacidad
            </h1>

            <div className="space-y-12 text-sm md:text-base leading-relaxed font-light text-gray-800">
              
              {/* Section 1 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">1. Identidad y Responsable</h2>
                <p>
                  El responsable del tratamiento de sus datos personales es Edwin Hernández Lucatero, con domicilio profesional en [Tu Dirección en Adactia/Oficina], misma que se utiliza para fines de notificaciones relacionadas con este sitio.
                </p>
              </section>

              {/* Section 2 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">2. Datos que recolectamos</h2>
                <p>
                  Para las finalidades señaladas en el presente aviso, podemos recabar sus datos personales de distintas formas: cuando usted nos los proporciona directamente o cuando visita nuestro sitio de internet. Los datos que obtenemos por este medio pueden ser, entre otros:
                </p>
                <ul className="list-disc pl-5 space-y-2 marker:text-black">
                  <li>Nombre completo</li>
                  <li>Correo electrónico</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">3. Finalidad del tratamiento</h2>
                <p>
                  Sus datos personales serán utilizados para las siguientes finalidades:
                </p>
                <ul className="list-disc pl-5 space-y-2 marker:text-black">
                  <li>Enviar el boletín semanal con contenido exclusivo.</li>
                  <li>Responder a sus consultas o solicitudes de información.</li>
                  <li>Analizar métricas de lectura para mejorar la calidad del contenido.</li>
                </ul>
              </section>

              {/* Section 4 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">4. No transferencia a terceros</h2>
                <p>
                  En blanco y negro: No vendemos, ni compartimos sus datos con terceros. Su información solo es procesada a través de nuestra plataforma de envíos segura, la cual cumple con estándares internacionales.
                </p>
              </section>

              {/* Section 5 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">5. Derechos ARCO</h2>
                <p>
                  Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada adecuadamente (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición). Para el ejercicio de cualquiera de los derechos ARCO, usted podrá:
                </p>
                <ul className="list-disc pl-5 space-y-2 marker:text-black">
                  <li>Darse de baja automáticamente a través del enlace "Unsubscribe" en el pie de página de cualquier correo recibido.</li>
                  <li>Solicitar corrección o eliminación directa contactando a través de este sitio web.</li>
                </ul>
              </section>

              {/* Section 6 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">6. Uso de Cookies</h2>
                <p>
                  Este sitio utiliza cookies técnicas para mejorar la experiencia de navegación y herramientas de análisis básicas para entender qué temas interesan más a la audiencia, sin identificar personalmente al usuario.
                </p>
              </section>

              {/* Section 7 */}
              <section className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-widest text-black">7. Actualizaciones</h2>
                <p>
                  Cualquier cambio a este aviso será publicado en esta misma página. Claridad ante todo.
                </p>
              </section>
            </div>

            <div className="mt-20 pt-8 border-t border-gray-100 text-xs text-gray-400 font-medium tracking-wide">
              Última actualización: Febrero, 2026.
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default PrivacyPage;