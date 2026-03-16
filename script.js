document.getElementById("fillExample").addEventListener("click", () => {
  document.getElementById("w1").value = 0.01;
  document.getElementById("w2").value = 0.07;
  document.getElementById("w3").value = 0.015;
  document.getElementById("w4").value = 0.02;
  document.getElementById("w5").value = 0.03;
  document.getElementById("n_sub").value = 6;
  document.getElementById("t_rec").value = 10.7;
  document.getElementById("kp_max").value = 43;
  document.getElementById("Pm").value = 5.12;
  document.getElementById("Tm").value = 6451;
  document.getElementById("Za").value = 23.6;
  document.getElementById("Zp").value = 17.6;
});

function calculate() {
  const w1 = parseFloat(document.getElementById("w1").value);
  const w2 = parseFloat(document.getElementById("w2").value);
  const w3 = parseFloat(document.getElementById("w3").value);
  const w4 = parseFloat(document.getElementById("w4").value);
  const w5 = parseFloat(document.getElementById("w5").value);
  const n = parseInt(document.getElementById("n_sub").value);
  const t_rec = parseFloat(document.getElementById("t_rec").value);
  const kp_max_val = parseFloat(document.getElementById("kp_max").value);

  const w_oc = w1 + w2 + w3 + w4 + n * w5;
  const ka_oc = (w_oc * t_rec) / 8760;
  const kp_oc = (1.2 * kp_max_val) / 8760;

  const w_dk = 2 * w_oc * (ka_oc + kp_oc);
  const w_ds = w_dk + w4;

  const Pm = parseFloat(document.getElementById("Pm").value) * 1000;
  const Tm = parseFloat(document.getElementById("Tm").value);
  const Za = parseFloat(document.getElementById("Za").value);
  const Zp = parseFloat(document.getElementById("Zp").value);

  const w_tr = 0.01;
  const tv_tr = 45 * Math.pow(10, -3);
  const kp_tr = 4 * Math.pow(10, -3);

  const MW_ned_a = w_tr * tv_tr * Pm * Tm;
  const MW_ned_p = kp_tr * Pm * Tm;
  const TotalLoss = Za * MW_ned_a + Zp * MW_ned_p;

  const output = document.getElementById("output");
  output.innerHTML = `
        <div class="res-item">ω_ос: ${w_oc.toFixed(3)} рік⁻¹</div>
        <div class="res-item">k_а.ос: ${ka_oc.toExponential(2)}</div>
        <div class="res-item">ω_дс: ${w_ds.toFixed(4)} рік⁻¹</div>
        <hr>
        <div class="res-item">М(W нед.а): ${MW_ned_a.toFixed(0)} кВт·год</div>
        <div class="res-item">М(W нед.п): ${MW_ned_p.toFixed(0)} кВт·год</div>
        <div class="res-item" style="color:red">Загальні збитки: ${TotalLoss.toLocaleString()} грн</div>
    `;
  document.getElementById("results").style.display = "block";
}
