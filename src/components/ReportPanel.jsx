import { useEffect, useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import styles from "../styles/Report.module.css";

function Report() {
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const reportRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:8000/get_logs")
      .then((res) => res.json())
      .then((data) => {
        setLogs(data);
        processLogs(data);
      })
      .catch((err) => console.error("Error al cargar logs:", err));
  }, []);

  // Función para calcular intervalo de confianza (95%) de una proporción
  const confidenceInterval = (success, total) => {
    if (total === 0) return [0, 0];
    const p = success / total;
    const z = 1.96; // 95%
    const error = z * Math.sqrt((p * (1 - p)) / total);
    return [Math.max(0, (p - error) * 100), Math.min(100, (p + error) * 100)];
  };

  const processLogs = (logs) => {
    const summary = {
      "Bell-LaPadula": { success: 0, failure: 0, total: 0, weightedScore: 0 },
      Biba: { success: 0, failure: 0, total: 0, weightedScore: 0 },
    };

    logs.forEach((log) => {
      const modelMatch = log.match(/Model:\s(.*?)\s\|/);
      const resultMatch = log.match(/Result:\s(.*?)\s\|/);
      const levelMatch = log.match(/Level:\s(\d+)/);

      if (!modelMatch || !resultMatch) return;
      const model = modelMatch[1];
      const result = resultMatch[1];
      const level = levelMatch ? parseInt(levelMatch[1]) : 1; // criticidad

      if (!summary[model]) return;

      summary[model].total++;
      if (result === "Success") {
        summary[model].success++;
        summary[model].weightedScore += level; // éxito ponderado
      } else {
        summary[model].failure++;
      }
    });

    setSummary(summary);
  };

  const getDetailedAnalysis = () => {
    if (!summary) return null;
    const blp = summary["Bell-LaPadula"];
    const biba = summary["Biba"];

    const blpSuccessRate = blp.total
      ? ((blp.success / blp.total) * 100).toFixed(2)
      : "0.00";
    const bibaSuccessRate = biba.total
      ? ((biba.success / biba.total) * 100).toFixed(2)
      : "0.00";

    const [blpLow, blpHigh] = confidenceInterval(blp.success, blp.total);
    const [bibaLow, bibaHigh] = confidenceInterval(biba.success, biba.total);

    return (
      <div className={styles.analysisBox}>
        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Análisis Comparativo de Modelos de Seguridad
        </h3>
        <table className={styles.summaryTable}>
          <thead>
            <tr>
              <th>Modelo</th>
              <th>Total</th>
              <th>Éxitos</th>
              <th>Fallos</th>
              <th>% Éxito</th>
              <th>IC 95%</th>
              <th>Puntaje Ponderado</th>
              <th>Observación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bell-LaPadula</strong></td>
              <td>{blp.total}</td>
              <td>{blp.success}</td>
              <td>{blp.failure}</td>
              <td>{blpSuccessRate}%</td>
              <td>{blpLow.toFixed(2)}% - {blpHigh.toFixed(2)}%</td>
              <td>{blp.weightedScore}</td>
              <td>
                Fuerte en <strong>confidencialidad</strong>. Mejor desempeño en recursos sensibles.
              </td>
            </tr>
            <tr>
              <td><strong>Biba</strong></td>
              <td>{biba.total}</td>
              <td>{biba.success}</td>
              <td>{biba.failure}</td>
              <td>{bibaSuccessRate}%</td>
              <td>{bibaLow.toFixed(2)}% - {bibaHigh.toFixed(2)}%</td>
              <td>{biba.weightedScore}</td>
              <td>
                Robusto en <strong>integridad</strong>. Adecuado para operaciones críticas.
              </td>
            </tr>
          </tbody>
        </table>

        <p>
          <strong>Bell-LaPadula</strong> es más eficaz al restringir accesos no autorizados, 
          destacando su fortaleza en escenarios donde la <em>confidencialidad</em> es crítica. 
          En contraste, <strong>Biba</strong> tiene un mejor desempeño en la protección de la  
          <em> integridad </em> de los datos, al limitar escrituras desde niveles de menor confianza. 
          Sin embargo, al ponderar los resultados por la criticidad de los recursos, 
          se evidencia que las diferencias pueden variar según la naturaleza de la información 
          protegida. El uso de intervalos de confianza (95%) aporta un marco estadístico que 
          refuerza la validez del análisis.
        </p>
      </div>
    );
  };

  const getRecommendation = () => {
    if (!summary) return null;
    const blp = summary["Bell-LaPadula"];
    const biba = summary["Biba"];

    const blpWeighted = blp.weightedScore;
    const bibaWeighted = biba.weightedScore;

    if (blp.total < 5 || biba.total < 5) {
      return (
        <p>
           <strong>Advertencia:</strong> El tamaño de muestra es reducido. Los resultados deben
          interpretarse con precaución y se recomienda recolectar más datos (al menos 5 de cada modelo) antes de una decisión final.
        </p>
      );
    }

    if (blpWeighted > bibaWeighted * 1.1) {
      return (
        <>
          <p>
            <strong>Recomendación:</strong> Bell-LaPadula muestra mayor eficacia ponderada en accesos
            críticos. Es más apropiado para entornos donde la{" "}
            <strong>confidencialidad</strong> es vital.
          </p>
          <p>
            En conclusión, para <strong>Pollito S.A.</strong> se recomienda priorizar este modelo,
            complementado con elementos de Biba en áreas donde la <strong>integridad</strong> 
            de los datos, como contabilidad y producción, sea prioritaria. 
            Una estrategia híbrida garantizaría un equilibrio óptimo.
          </p>
        </>
      );
    } else if (bibaWeighted > blpWeighted * 1.1) {
      return (
        <>
          <p>
            <strong>Recomendación:</strong> Biba obtiene un mejor desempeño ponderado en operaciones
            críticas. Es más adecuado donde la <strong>integridad</strong> de datos es prioritaria.
          </p>
          <p>
            No obstante, dada la sensibilidad de la información que maneja <strong>Pollito S.A.</strong>,
            se sugiere mantener ciertos principios de Bell-LaPadula para preservar la <strong>confidencialidad</strong>.
          </p>
        </>
      );
    } else {
      return (
        <p>
          <strong>Recomendación:</strong> Ambos modelos son comparables en desempeño. Se sugiere una
          implementación combinada: Bell-LaPadula para áreas de confidencialidad alta y Biba para
          procesos que requieren integridad estricta. Esto aportará mayor solidez a la seguridad 
          organizacional.
        </p>
      );
    }
  };

  const downloadPDF = () => {
    const input = reportRef.current;
    if (!input) return;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      const timestamp = new Date().toISOString().slice(0, 10);
      pdf.save(`informe_simulacion_${timestamp}.pdf`);
    });
  };

  return (
    <div className={styles.reportWrapper}>
      <div className={styles.report} ref={reportRef}>
        <h1>📄 Informe de Simulación de Seguridad - Pollito S.A.</h1>
        <p>
          Este informe presenta los resultados de la simulación aplicada en <strong>Pollito S.A.</strong>, 
          con el objetivo de evaluar dos modelos clásicos de seguridad: 
          <strong> Bell-LaPadula </strong> y <strong>Biba</strong>. 
          El análisis incluye un <strong>registro detallado</strong> de accesos permitidos y denegados, 
          la <strong>comparación cuantitativa y cualitativa</strong> de la eficacia de ambos modelos, 
          y una <strong>recomendación final fundamentada en evidencia</strong> para apoyar la toma de decisiones 
          de la organización.
        </p>

        <section>
          <h2>1. Registro de Accesos</h2>
          <p>
            Durante la simulación, cada intento de acceso quedó registrado indicando 
            el modelo evaluado, el resultado (<em>Success</em> o <em>Failure</em>), y el nivel de criticidad del recurso. 
            Esto permite observar de manera clara qué modelo bloquea más accesos indebidos 
            y cuáles son más permisivos. A continuación se listan los registros capturados:
          </p>
          <div className={styles.logBox}>
            {logs.length === 0 ? (
              <p>No hay registros disponibles.</p>
            ) : (
              logs.map((log, index) => <pre key={index}>{log}</pre>)
            )}
          </div>
        </section>

        <section>
          <h2>2. Análisis Comparativo</h2>
          {summary ? getDetailedAnalysis() : <p>Cargando análisis...</p>}
        </section>

        <section>
          <h2>3. Recomendación Final</h2>
          {summary ? getRecommendation() : <p>Cargando recomendación...</p>}
        </section>
      </div>

      <div className={styles.buttonBox}>
        <button onClick={downloadPDF} className={styles.downloadButton}>
          Descargar Informe en PDF
        </button>
      </div>
    </div>
  );
}

export default Report;
