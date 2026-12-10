#!/usr/bin/env node
/** Print a compact summary of database platform entries: node scripts/navaldb-peek.mjs ru aircraft */
import { loadDb, val } from './navaldb-lib.mjs';
const [cc, kind] = process.argv.slice(2);
const db = loadDb();
const v = (d) => { const x = val(d); return x == null ? '—' : x; };
for (const [id, e] of db.platforms) {
  if (cc && !id.startsWith(cc.toUpperCase() + '_')) continue;
  if (kind && !e._cat.includes(kind)) continue;
  const D = e.dimensions || {}, P = e.performance || {};
  if (e.kind === 'aircraft') {
    console.log(`\n## ${id} | ${e.display_name} | ${e.type} L${v(D.length_m)} span ${v(D.wingspan_m)} max ${v(P.max_speed_kmh)} cruise ${v(P.cruise_speed_kmh)} ceil ${v(P.ceiling_m)} radius ${v(P.combat_radius_km)} end ${v(P.endurance_h)}h crew ${v(e.crew)} rcs ${e.signature?.rcs_class}`);
    console.log('  S:', (e.sensors || []).map(s => s.sensor_id).join(', '));
    for (const l of e.loadouts || []) console.log(`  L[${l.id}] ${l.role}: ` + (l.weapons || []).map(w => `${w.weapon_id}x${typeof w.count === 'object' ? v(w.count) : w.count}`).join(', '));
  } else {
    console.log(`\n## ${id} | ${e.display_name} | ${e.type} L${v(D.length_m)} B${v(D.beam_m)} disp ${v(D.displacement_full_t)}/${v(D.displacement_submerged_t)} mast ${v(D.mast_height_m)} spd ${v(P.max_speed_kn)}/${v(P.submerged_speed_kn)} sig ${e.signature?.rcs_class}/${e.signature?.acoustic_class}`);
    console.log('  S:', (e.sensors || []).map(s => s.sensor_id).join(', '));
    console.log('  W:', (e.armament || []).map(a => `${a.weapon_id}x${v(a.rounds)}${a.mounts != null ? '/m' + v(a.mounts) : ''}`).join(', '));
    if (e.vls) console.log('  VLS:', v(e.vls.cells), '|', (e.vls.compatible || []).join(' '));
    const tt = e.torpedo_tubes || P.torpedo_tubes;
    if (tt) console.log('  TT:', v(tt.count), 'x', tt.calibre_mm, 'cap', v(tt.weapons_capacity));
    console.log('  FC:', v(e.fire_control?.area_sam_channels), '+', v(e.fire_control?.point_defence_channels), '| av:', (e.aviation?.aircraft || []).map(a => `${a.platform_id}x${a.count}`).join(','), '| hulls', (e.hull_names || []).length);
  }
}
