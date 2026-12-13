(() => {
  const board = document.querySelector('.dispatch-machine');
  const picker = document.querySelector('.route-picker');
  const routes = [
    {
      service: 'dispatch', label: 'Example work order', subject: 'Loading dock door won’t close.',
      stages: ['Service request', 'Intake agent', 'Crew calendar', 'Dispatcher review'],
      notes: ['The site manager reports a jammed door at the loading bay.', 'The agent extracts the address, fault and access window.', 'A qualified crew has an opening before the next shift.', 'Confirm the proposed visit with the site manager.'],
      status: 'Handoff to dispatch', levels: [84, 48, 104, 64]
    },
    {
      service: 'sales', label: 'Example sales lead', subject: 'A supplier opens a second depot.',
      stages: ['Lead list', 'Research agent', 'Draft outreach', 'Sales review'],
      notes: ['A regional supplier enters the prospect list.', 'The agent finds the expansion announcement and relevant buyer.', 'An introduction is drafted around the new depot.', 'A sales rep edits the introduction before sending it.'],
      status: 'Handoff to sales', levels: [44, 96, 48, 100]
    },
    {
      service: 'support', label: 'Example support case', subject: 'A replacement part hasn’t arrived.',
      stages: ['Support inbox', 'Triage agent', 'Order lookup', 'Case owner'],
      notes: ['A customer asks about a missing replacement part.', 'The agent identifies the order and the missing item.', 'Shipment details are attached to the case.', 'A support specialist chooses the remedy and replies.'],
      status: 'Handoff to support', levels: [111, 73, 113, 41]
    }
  ];
  const drawing = board.querySelector('.rail-drawing');
  const rail = drawing.querySelector('.trace-rail');
  const center = drawing.querySelector('.trace-center');
  const trail = drawing.querySelector('.trace-run');
  const packet = drawing.querySelector('.trace-packet');
  const replay = board.querySelector('.trace-replay');
  const announcement = board.querySelector('.trace-announcement');
  const mobile = matchMedia('(max-width:620px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const fractions = [0.125, 0.375, 0.625, 0.875];
  const stageButtons = [...board.querySelectorAll('.station-list li')].map((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'station-control';
    button.textContent = item.textContent;
    button.addEventListener('click', () => inspect(index));
    item.replaceChildren(button);
    return button;
  });
  let current = Number(picker.querySelector(':checked').value);
  let stage = 3;
  let distances = [];
  let railLength = 0;
  let pathPoints = [];
  let frame = 0;
  let autoPlayed = false;
  let elapsed = 0;
  let startedAt = 0;
  let paused = false;
  const legDuration = 3700;
  const travelDuration = 800;
  const totalDuration = legDuration * 3;
  const svgNamespace = 'http://www.w3.org/2000/svg';

  function shape(name, attributes) {
    const element = document.createElementNS(svgNamespace, name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    return element;
  }
  function layout(route) {
    // Work in the direction of travel, then transpose the rail for a phone.
    const vertical = mobile.matches;
    const length = vertical ? 196 : 800;
    const levels = route.levels.map(value => vertical ? Math.round(value * 0.47 + 9) : value);
    const coordinates = (along, across) => vertical ? [across, along] : [along, across];
    const stations = levels.map((level, i) => coordinates(length * fractions[i], level));
    const polyline = [coordinates(0, levels[0])];
    const checkpoints = [{point: polyline[0], distance: 0}];
    const stops = [];
    let distance = 0;
    function append(point) {
      const last = polyline[polyline.length - 1];
      distance += Math.hypot(point[0] - last[0], point[1] - last[1]);
      polyline.push(point);
      checkpoints.push({point, distance});
    }
    for (let i = 0; i < stations.length; i++) {
      if (i > 0) {
        const middle = length * (fractions[i] + fractions[i - 1]) / 2;
        const half = Math.min((length / 4 - 12) / 2, Math.abs(levels[i] - levels[i - 1]) / 2);
        append(coordinates(middle - half, levels[i - 1]));
        append(coordinates(middle + half, levels[i]));
      }
      append(stations[i]);
      stops.push(distance);
    }
    append(coordinates(length, levels[3]));
    return {stations, stops, checkpoints, total: distance, path: 'M' + polyline.map(point => point.join(' ')).join(' L')};
  }
  function paintRail() {
    const isMobile = mobile.matches;
    drawing.setAttribute('viewBox', isMobile ? '0 0 90 196' : '0 0 800 148');
    const lines = routes.map(layout);
    const active = lines[current];
    distances = active.stops;
    for (const path of [rail, center, trail]) path.setAttribute('d', active.path);
    const neighbors = drawing.querySelector('.draft-routes');
    neighbors.replaceChildren();
    lines.forEach((line, index) => {
      if (index === current) return;
      neighbors.append(shape('path', {class: 'branch', d: line.path}));
      const shift = isMobile ? 'translate(-3 0)' : 'translate(0 3)';
      neighbors.append(shape('path', {class: 'etched', d: line.path, transform: shift}));
      line.stations.forEach(([x, y]) => neighbors.append(shape('circle', {class: 'inactive-jack', cx: x, cy: y, r: 2.5})));
    });
    const jacks = drawing.querySelector('.junctions');
    const guides = drawing.querySelector('.guides');
    jacks.replaceChildren();
    guides.replaceChildren();
    active.stations.forEach(([x, y], i) => {
      const jack = shape('g', {class: 'junction' + (i === 3 ? ' human-jack' : ''), transform: 'translate(' + x + ' ' + y + ')'});
      if (i === 3) jack.append(shape('rect', {class: 'socket', x:-7, y:-7, width:14, height:14, transform:'rotate(45)'}));
      else jack.append(shape('circle', {class: 'socket', r:7}));
      jack.append(shape('circle', {class: 'socket-core', r:3}));
      jack.append(shape('circle', {class: 'arrival-echo', r: 8}));
      jacks.append(jack);
      guides.append(shape('path', {class:'guide',d:'M' + x + ' ' + y + (isMobile ? 'H90' : 'V148')}));
    });
    railLength = active.total;
    pathPoints = active.checkpoints;
    trail.style.strokeDasharray = railLength + ' ' + railLength;
  }
  function showStage(index) {
    stage = index;
    const route = routes[current];
    board.querySelector('.order-stub dt').textContent = route.stages[index];
    board.querySelector('.order-stub dd').textContent = route.notes[index];
    board.querySelector('.trace-position span').textContent = index === 3 ? route.status : 'Stage ' + (index + 1) + ' of 4';
    stageButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    drawing.querySelectorAll('.junction').forEach((jack, i) => {
      jack.classList.toggle('passed', i <= index);
      jack.classList.toggle('here', i === index);
    });
  }
  function position(distance) {
    // Use the same numeric geometry as the rail. An SVG measurement can lag a path change by a frame.
    const endIndex = pathPoints.findIndex((point, i) => i > 0 && point.distance >= distance);
    const end = pathPoints[endIndex < 0 ? pathPoints.length - 1 : endIndex];
    const start = pathPoints[endIndex < 0 ? pathPoints.length - 2 : endIndex - 1];
    const t = Math.max(0, Math.min(1, (distance - start.distance) / (end.distance - start.distance)));
    const x = start.point[0] + (end.point[0] - start.point[0]) * t;
    const y = start.point[1] + (end.point[1] - start.point[1]) * t;
    packet.setAttribute('transform','translate(' + x + ' ' + y + ')');
    trail.style.strokeDashoffset = railLength - distance;
  }
  const transportIcons = {
    'Trace request': 'M6 3l11 7-11 7z',
    'Pause trace': 'M7 3v14M15 3v14',
    'Resume trace': 'M6 3l11 7-11 7z',
    'Replay trace': 'M4 8a7 7 0 1 1 0 6M4 3v5h5',
    'Next stage': 'M5 4l8 6-8 6m11-12v12'
  };
  function replayState(label, accessibleLabel = label) {
    replay.querySelector('path').setAttribute('d', transportIcons[label]);
    replay.querySelector('span').textContent = label;
    replay.setAttribute('aria-label', accessibleLabel);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    board.classList.remove('is-tracing');
    elapsed = 0;
    paused = false;
    replayState(reduced.matches ? 'Next stage' : 'Replay trace');
  }
  function inspect(index, announce = true) {
    autoPlayed = true;
    stop();
    showStage(index);
    position(distances[index]);
    if (announce) announcement.textContent = routes[current].stages[index] + '. ' + routes[current].notes[index];
  }
  function pause() {
    if (!frame) return;
    elapsed = Math.min(totalDuration, performance.now() - startedAt);
    cancelAnimationFrame(frame);
    frame = 0;
    paused = true;
    board.classList.remove('is-tracing');
    replayState('Resume trace');
  }
  function run() {
    autoPlayed = true;
    const route = routes[current];
    if (reduced.matches) {
      inspect((stage + 1) % 4);
      return;
    }
    if (!paused) {
      stop();
      showStage(0);
      position(distances[0]);
    }
    paused = false;
    startedAt = performance.now() - elapsed;
    board.classList.add('is-tracing');
    replayState('Pause trace');
    function tick(now) {
      elapsed = Math.max(0, now - startedAt);
      const leg = Math.min(Math.floor(elapsed / legDuration), 3);
      if (leg !== stage) showStage(leg);
      if (leg === 3) {
        position(distances[3]);
        stop();
        announcement.textContent = route.stages[3] + '. ' + route.notes[3];
        return;
      }
      // Give each note time on paper, then move the packet to its next owner.
      const progress = Math.max(0, (elapsed % legDuration - (legDuration - travelDuration)) / travelDuration);
      const eased = progress * progress * (3 - 2 * progress);
      position(distances[leg] + eased * (distances[leg + 1] - distances[leg]));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  function select(index, fromVisitor = false) {
    stop();
    current = index;
    const route = routes[index];
    board.dataset.route = index;
    board.querySelector('.order-label span').textContent = route.label;
    board.querySelector('.order-subject').textContent = route.subject;
    stageButtons.forEach((button, i) => {button.textContent = route.stages[i]});
    paintRail();
    packet.setAttribute('visibility', 'visible');
    showStage(0);
    position(distances[0]);
    replayState(reduced.matches ? 'Next stage' : 'Trace request');

    if (fromVisitor) {
      const select = document.querySelector('.brief-form select[name="service"]');
      if (select) {
        select.value = route.service;
        select.dispatchEvent(new Event('change', {bubbles:true}));
      }
      announcement.textContent = route.label + '. ' + route.subject;
      if (!reduced.matches) {
        board.querySelector('.work-order').animate([
          {transform:'translateY(-8px) rotate(-0.6deg)',opacity:0.83},
          {transform:'none',opacity:1}
        ], {duration:280,easing:'cubic-bezier(.18,.77,.25,1)'});
      }
      if (!mobile.matches && !reduced.matches) run();
    }
  }
  const replayLabel = document.createElement('span');
  replayLabel.textContent = 'Replay trace';
  replay.lastChild.replaceWith(replayLabel);
  replay.hidden = false;
  replay.addEventListener('click', () => {
    if (frame) pause();
    else run();
  });
  picker.addEventListener('change', event => select(Number(event.target.value), true));
  mobile.addEventListener('change', () => {
    stop();
    paintRail();
    showStage(stage);
    position(distances[stage]);
  });
  reduced.addEventListener('change', () => inspect(stage, false));
  document.addEventListener('visibilitychange', () => {if (document.hidden && frame) pause()});
  select(current);
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.9 && !autoPlayed && !document.hidden && !reduced.matches && !mobile.matches) run();
    if (!entry.isIntersecting && frame) pause();
  }, {threshold: [0, 0.9]});
  observer.observe(board.querySelector('.work-order'));
})();
