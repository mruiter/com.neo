'use strict';

const LoggingZwaveDevice = require('../../lib/LoggingZwaveDevice');
const luminanceOpts = require('../../lib/luminance');

class MultiSensor_PD03Z extends LoggingZwaveDevice {
  async onNodeInit() {
    const capabilities = [
      'measure_battery',
      'alarm_motion',
      'alarm_tamper',
      'measure_temperature',
      'measure_luminance',
      'measure_humidity',
    ];

    for (const capability of capabilities) {
      if (!this.hasCapability(capability)) {
        await this.addCapability(capability);
      }
    }

    this.registerCapability('measure_battery', 'BATTERY');
    this.registerCapability('alarm_motion', 'NOTIFICATION');
    this.registerCapability('alarm_tamper', 'NOTIFICATION');
    this.registerCapability('measure_temperature', 'SENSOR_MULTILEVEL');
    this.registerCapability('measure_luminance', 'SENSOR_MULTILEVEL', luminanceOpts);
    this.registerCapability('measure_humidity', 'SENSOR_MULTILEVEL');
  }
}

module.exports = MultiSensor_PD03Z;
