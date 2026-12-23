'use strict';

/** Loxone `details.animation` of a Jalousie with slats: loxone-homekit gives only these a tilt. */
const ANIMATION_BLINDS = 0;

/**
 * The controls that get a slat tilt in HomeKit, for the "Tiltable slats" switches in the
 * config UI. A screen can be among them: Loxone Config may have it down as blinds.
 */
function tiltableBlinds(items) {
  return items
    .filter((item) => item.type === 'Jalousie' && item.control.details.animation === ANIMATION_BLINDS)
    .map((item) => ({ uuid: item.uuid, name: item.name, room: item.roomName || '' }))
    .sort((a, b) => a.room.localeCompare(b.room) || a.name.localeCompare(b.name));
}

module.exports = { tiltableBlinds };
