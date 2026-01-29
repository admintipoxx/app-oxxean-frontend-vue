<script setup>
  const props = defineProps({
    show: Boolean,
    data: Object
  });

const imprimirContrato = () => {
  const contenido = document.getElementById('printable-contract').innerHTML;
  const ventanaId = window.open('', '_blank');

  ventanaId.document.write(`
    <html>
      <head>
        <title>Contrato de Trabajo - ${props.data.trabajador}</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css">
        <style>
          body { 
            font-family: 'Helvetica', 'Arial', sans-serif;
            background-color: white !important; 
            padding: 20px;
          }
          .document-paper { 
            border: none !important; 
            box-shadow: none !important; 
            width: 100% !important; 
          }
          /* Forzar impresión de colores de fondo (importante para las cajas de evidencia) */
          .bg-light { 
            background-color: #f8f9fa !important; 
            -webkit-print-color-adjust: exact; 
            print-color-adjust: exact; 
          }
          .text-muted { color: #6c757d !important; }
          .contract-text { 
            text-align: justify; 
            font-size: 0.85rem; 
            line-height: 1.4; 
          }
          /* Ajustes para que las columnas de Bootstrap no se rompan al imprimir */
          .row, .form-row {
            display: flex;
            flex-wrap: wrap;
            margin-right: -5px;
            margin-left: -5px;
          }
          @media print {
            @page { margin: 1cm; }
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="container-fluid p-4">
          ${contenido}
        </div>
        <script>
          // Esperar a que carguen las fuentes e imágenes antes de lanzar el print
          window.onload = function() {
            setTimeout(() => {
              window.print();
              window.onafterprint = function() { window.close(); };
            }, 500); // Pequeño delay para asegurar renderizado de iconos
          };
        <\/script>
      </body>
    </html>
  `);

  ventanaId.document.close();
};
</script>

<template>
  <div v-if="show">
    <div class="modal-backdrop fade show"></div>
    <div class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-xl modal-dialog-scrollable" role="document">
        <div class="modal-content border-0 shadow-lg">
          
          <div class="modal-header bg-oxxean-primary text-white p-2">
            <h5 class="modal-title font-weight-bold ml-2">Previsualización de Contrato</h5>
            <button type="button" class="close text-white" @click="$emit('close')">
              <span>&times;</span>
            </button>
          </div>

          <div class="modal-body bg-light p-4" v-if="data">
            <div id="printable-contract" class="document-paper p-5 shadow-sm bg-white mx-auto">
              <div class="form-row mb-4 align-items-center">
                <div class="col-sm-6 text-left">
                  <h4 class="font-weight-bold mb-1">CONTRATO DE TRABAJO</h4>
                  <h5 class="text-secondary mb-0">PARA TRABAJADOR PORTUARIO</h5>
                </div>

                <div class="col-sm-6 text-right">
                  <img src="/icons/Transparente1.png" width="180px" alt="Logo OXXEAN" class="img-fluid">
                </div>
              </div>

              <div class="form-row">
                <div class="col-sm-4 d-flex justify-content-between"><strong>FECHA:</strong> {{ data.fecha }}</div>
                <div class="col-sm-4 d-flex justify-content-between"><strong>ID RELACIÓN LABORAL:</strong> {{ data.idRelacionLaboral }}</div>
              </div>

              <div class="form-row">
                <div class="col-sm-4 d-flex justify-content-between"><strong>EMPRESA:</strong> {{ data.empresa }}</div>
                <div class="col-sm-4 d-flex justify-content-between"><strong>RUT EMPRESA:</strong> {{ data.rutEmpresa }}</div>
                <div class="col-sm-4 d-flex justify-content-between"><strong>NAVE:</strong> {{ data.nave }}</div>
              </div>
              <div class="form-row mt-2">
                <div class="col-sm-4 d-flex justify-content-between">
                  <strong>TRABAJADOR:</strong>
                  <span class="text-right">
                      {{ data.trabajador }}
                  </span>
                </div>
                <div class="col-sm-4 d-flex justify-content-between">
                  <strong>RUT TRABAJADOR:</strong> {{ data.rutTrabajador }}
                </div>
              </div>
              <div class="form-row">
                <div class="col-sm-4 d-flex justify-content-between">
                  <strong>TURNO:</strong> {{ data.turno }}
                </div>
                <div class="col-sm-4 d-flex justify-content-between">
                  <strong>VALOR TURNO:</strong> ${{ data.valorTurno?.toLocaleString('es-CL') }}
                </div>
                <div class="col-sm-4 d-flex justify-content-between">
                  <strong>FAENA: </strong> {{ data.faena }}
                </div>
              </div>
              <hr>
              <div class="contract-text text-justify " style="font-size: 0.85rem; line-height: 1.4;">
                <h6 class="pt-2">De acuerdo al Código del Trabajo y disposiciones complementarias se deja constancia que:</h6>
                <ul class="pl-3 list-unstyled">
                  <li class="mb-2">- El trabajador se contrata para realizar funciones de carga y descarga en naves y recintos portuarios y demás faenas propias de la actividad portuaria, aplicando para estos efectos el inciso primero del art. 12, 133 y 137 del Código del Trabajo.</li>
                  <li class="mb-2">- El presente contrato expira al término del turno. Si con autorización de la empresa se prolongara el turno, el sobretiempo se considera horas extraordinarias.</li>
                  <li class="mb-2">- El contrato finalizará si se produjese un caso fortuito o de fuerza mayor que impida realizar al empleador el trabajo convenido, el cual recibirá la remuneración correspondiente al medio turno.</li>
                  <li class="mb-2">- El pago de las remuneraciones se realizara dentro de 24 horas siguientes al término del turno con exclusión de domingos y festivos.</li>
                  <li class="mb-2">- Se realizará descuentos legales correspondientes a las leyes sociales.</li>
                  <li class="mb-2">- El trabajador declara haber participado en un curso/charla de inducción sobre riesgo típico a que se expone, mercancías peligrosas, métodos correctos de trabajo, en el momento de contrato de sus servicios.</li>
                  <li class="mb-2">- El trabajador declara haber laborado durante el turno inmediatamente anterior y que no se encuentra con licencia médica por enfermedad o accidente.</li>
                  <li class="mb-2">- El trabajador declara conocer los riesgos que entrañan sus labores, las medidas preventivas y los métodos de trabajo correctos, la identificación y características de los productos peligrosos, los límites permisibles de los mismos, los peligros para la salud y las medidas de control y de prevención que debe adoptar para evitar tales riesgos.</li>
                  <li class="mb-2">- El trabajador se compromete a cumplir con todo lo expuesto en el reglamento interno de Orden, Higiene y Seguridad de la Empresa, y solicitar a su jefe directo instrucciones sobre todos y cada uno de los aspectos relacionados en las operaciones y/o su función.</li>
                  <li class="mb-2">- El presente contrato se emite en dos en ejemplares quedando la primera copia para la empresa y segunda copia para el trabajador quienes para constancia firman.</li>
                </ul>
              </div>

              <div class="form-row mt-5">
                <div class="col-sm-6  rounded-lg small d-flex " style="min-height: 150px;">
                  <div class="bg-light d-flex align-items-center justify-content-center" style="width: 80px;">
                      <i class="fa-solid fa-file-signature text-muted" style="font-size: 3rem;"></i>
                  </div>
                  <div class="flex-grow-1 bg-light small p-2 d-flex flex-column justify-content-center">
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">Nombre</strong></div>
                        <div class="col-sm-7"><span class="text-uppercase">{{ data.trabajador }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">RUT</strong></div>
                        <div class="col-sm-7"><span class="">{{ data.rutTrabajador }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">FOLIO EVIDENCIA</strong></div>
                        <div class="col-sm-7"><span>{{ data.idRelacionLaboral }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">TIPO EVIDENCIA</strong></div>
                        <div class="col-sm-7"><span>WHATSAPP</span></div>
                    </div>
                    <div class="form-row no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">FECHA FIRMA</strong></div>
                        <div class="col-sm-7"><span>{{ data.fecha }}</span></div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 rounded-lg small d-flex " style="min-height: 150px;">
                  <div class="d-flex bg-light align-items-center justify-content-center" style="width: 80px;">
                      <i class="fa-solid fa-file-signature text-muted" style="font-size: 3rem;"></i>
                  </div>
                  <div class="flex-grow-1 bg-light small p-2 d-flex flex-column justify-content-center">
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">Nombre</strong></div>
                        <div class="col-sm-7"><span class="text-uppercase">{{ data.trabajador }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">RUT</strong></div>
                        <div class="col-sm-7"><span class="">{{ data.rutTrabajador }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">FOLIO EVIDENCIA</strong></div>
                        <div class="col-sm-7"><span>{{ data.idRelacionLaboral }}</span></div>
                    </div>
                    <div class="form-row border-bottom no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">TIPO EVIDENCIA</strong></div>
                        <div class="col-sm-7"><span>WHATSAPP</span></div>
                    </div>
                    <div class="form-row no-gutters py-1">
                        <div class="col-sm-5"><strong class="text-muted">FECHA FIRMA</strong></div>
                        <div class="col-sm-7"><span>{{ data.fecha }}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer bg-light">
            <button type="button" class="btn btn-sm btn-outline-secondary btn-size-oxxean" @click="$emit('close')">
              <i class="fa-solid fa-circle-xmark mr-1"></i> Cerrar
            </button>
            <button type="button" class="btn btn-sm btn-oxxean-primary btn-size-oxxean shadow-sm" @click="imprimirContrato">
              <i class="fas fa-print mr-1"></i> Imprimir Contrato
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  :deep(.modal-dialog) {
    max-width: 75%;
  }

  .document-paper {
    max-width: 100%; 
    min-height: 800px;
    border: 1px solid #ddd;
    background-color: white;
  }

  .contract-text p, .contract-text li {
    margin-bottom: 8px;
  }

  .bg-light {
    background-color: #f8f9fa !important;
  }
</style>