(function () {
  var form = document.getElementById('missed-call-calc');
  if (!form) return;

  var percentIds = ['calc-qualified', 'calc-convert'];
  var inputIds = ['calc-missed', 'calc-qualified', 'calc-convert', 'calc-value'];
  var inputs = inputIds.map(function (id) { return document.getElementById(id); });
  var error = document.getElementById('calc-error');
  var money = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2,
  });

  function update() {
    var valid = true;
    inputs.forEach(function (input) {
      var value = input.valueAsNumber;
      var isValid = Number.isFinite(value) && value >= 0;
      if (percentIds.includes(input.id)) isValid = isValid && value <= 100;
      input.setCustomValidity(isValid ? '' : 'Enter a non-negative number. Percentages must be from 0 to 100.');
      valid = valid && isValid;
    });

    error.hidden = valid;
    if (!valid) return;

    var calls = document.getElementById('calc-missed').valueAsNumber;
    var qualified = document.getElementById('calc-qualified').valueAsNumber / 100;
    var converted = document.getElementById('calc-convert').valueAsNumber / 100;
    var customerRevenue = document.getElementById('calc-value').valueAsNumber;
    var monthly = calls * qualified * converted * customerRevenue;
    document.getElementById('calc-revenue').textContent = money.format(monthly);
    document.getElementById('calc-annual').textContent = money.format(monthly * 12);
  }

  form.addEventListener('input', update);
  update();
})();
