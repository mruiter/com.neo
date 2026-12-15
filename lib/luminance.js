'use strict';

// Lux is never negative, but homey-zwavedriver reads Sensor Value signed: values above 32767 (2 bytes) came out negative.
module.exports = {
  reportParserOverride: true,
  reportParser: (report) => {
    if (report?.['Sensor Type'] !== 'Luminance (version 1)' || !Buffer.isBuffer(report['Sensor Value'])) return null;
    return report['Sensor Value'].readUIntBE(0, report.Level.Size) / 10 ** report.Level.Precision;
  },
};
