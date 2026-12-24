var total = +prompt("اكتب اجمالي التركة")


if (total > 0) {

 

  var wifeAlive = confirm("هل الزوجة على قيد الحياة؟")
  var motherAlive = confirm("هل الأم على قيد الحياة؟")
  var hasChildren = confirm("هل يوجد ابناء؟")

  var sons = 0
  var daughters = 0

  if (hasChildren) {
    sons = +prompt("اكتب عدد الابناء الذكور")
    daughters = +prompt("اكتب عدد الابناء الاناث")

    if (sons === 0) {
      if (daughters === 0) {
        hasChildren = false
      }
    }
  }



  var wifeShare = 0
  var motherShare = 0

  if (wifeAlive) {
    if (hasChildren) {
      wifeShare = 1 / 8
    } else {
      wifeShare = 1 / 4
    }
  }

  if (motherAlive) {
    if (hasChildren) {
      motherShare = 1 / 6
    } else {
      motherShare = 1 / 3
    }
  }

 

  var childrenShare = 1 - wifeShare - motherShare

  if (childrenShare < 0) {
    childrenShare = 0
  }

  var sonsShare = 0
  var daughtersShare = 0

  if (hasChildren) {
    if (sons > 0) {
      var sonUnits = sons * 2
      var daughterUnits = daughters
      var units = sonUnits + daughterUnits

      sonsShare = childrenShare * sonUnits / units
      daughtersShare = childrenShare * daughterUnits / units
    } else {
      sonsShare = 0
      daughtersShare = childrenShare
    }
  }

  

  var oneSonShare = 0
  var oneDaughterShare = 0

  if (sons > 0) {
    oneSonShare = sonsShare / sons
  }

  if (daughters > 0) {
    oneDaughterShare = daughtersShare / daughters
  }

 

  console.log("توزيع التركة ")
  console.log("اجمالي التركة: " + total + " جنيه")
  console.log("----------------------------------")

  if (wifeShare > 0) {
    console.log("نصيب الزوجة: " + (wifeShare * total).toFixed(2) + " جنيه")
  }

  if (motherShare > 0) {
    console.log("نصيب الأم: " + (motherShare * total).toFixed(2) + " جنيه")
  }

  if (sonsShare > 0) {
    console.log("نصيب الابناء: " + (sonsShare * total).toFixed(2) + " جنيه")
  }

  if (sons > 1) {
    console.log("نصيب الابن الواحد: " + (oneSonShare * total).toFixed(2) + " جنيه")
  }

  if (daughtersShare > 0) {
    console.log("نصيب البنات: " + (daughtersShare * total).toFixed(2) + " جنيه")
  }

  if (daughters > 1) {
    console.log("نصيب البنت الواحدة: " + (oneDaughterShare * total).toFixed(2) + " جنيه")
  }



} else {

  console.log("الرقم غير صحيح")

}
