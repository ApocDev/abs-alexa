'use strict';

const express = require('express');
const { ExpressAdapter } = require('ask-sdk-express-adapter');
const { skillBuilder } = require('./index');

const skillId = process.env.ALEXA_SKILL_ID;
if (!skillId) throw new Error('Set ALEXA_SKILL_ID to the registered custom skill ID.');

const skill = skillBuilder.withSkillId(skillId).create();
const app = express();
app.post('/alexa', new ExpressAdapter(skill).getRequestHandlers());
app.listen(8080);
