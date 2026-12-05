import PsychologicalPatient from '../../models/PsychologicalPatientSchema.js';
import PsychologicalAssessment from '../../models/PsychologicalAssessmentSchema.js';
import Alert from '../../models/AlertSchema.js';
import { assertPatientAccess } from '../../services/clinicalAuthorization.js';
import { createAssessment } from '../../Controllers/psychologyController.js';

jest.mock('../../models/PsychologicalPatientSchema.js', () => ({
  __esModule: true,
  default: { findOne: jest.fn() },
}));
jest.mock('../../models/PsychologicalAssessmentSchema.js', () => ({
  __esModule: true,
  default: { create: jest.fn() },
}));
jest.mock('../../models/AlertSchema.js', () => ({
  __esModule: true,
  default: { findOne: jest.fn(), create: jest.fn() },
}));
jest.mock('../../utils/logger.js', () => ({
  __esModule: true,
  default: { error: jest.fn() },
}));
jest.mock('../../services/clinicalAuthorization.js', () => ({
  assertPatientAccess: jest.fn(),
  assertTreatmentPlanAccess: jest.fn(),
}));

const CLINICIAN_ID = '507f191e810c19729de860ea';
const PATIENT_ID = '507f1f77bcf86cd799439012';
const ASSESSMENT_ID = '507f1f77bcf86cd799439014';

const responseMock = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

const payload = (itemNineScore = 0) => ({
  patient: PATIENT_ID,
  testType: 'PHQ-9',
  responses: Array.from({ length: 9 }, (_, index) => ({
    itemNumber: index + 1,
    itemText: `Pregunta ${index + 1}`,
    response: index === 8 ? itemNineScore : 0,
  })),
});

describe('createAssessment risk alert persistence', () => {
  let req;
  let res;

  beforeEach(() => {
    jest.clearAllMocks();
    req = { userId: CLINICIAN_ID, body: payload(1) };
    res = responseMock();

    PsychologicalPatient.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({ _id: PATIENT_ID, psychologist: CLINICIAN_ID }),
    });
    PsychologicalAssessment.create.mockResolvedValue({
      _id: ASSESSMENT_ID,
      patient: PATIENT_ID,
      psychologist: CLINICIAN_ID,
    });
    Alert.findOne.mockResolvedValue(null);
    Alert.create.mockResolvedValue({ _id: '507f1f77bcf86cd799439015' });
    assertPatientAccess.mockResolvedValue({ _id: '507f1f77bcf86cd799439016' });
  });

  it('persists a high-risk alert when PHQ-9 item 9 is positive', async () => {
    await createAssessment(req, res);

    expect(Alert.findOne).toHaveBeenCalledWith({
      patient: PATIENT_ID,
      clinician: CLINICIAN_ID,
      type: 'suicide_risk',
      resolved: false,
    });
    expect(Alert.create).toHaveBeenCalledWith({
      patient: PATIENT_ID,
      clinician: CLINICIAN_ID,
      type: 'suicide_risk',
      severity: 'high',
      relatedAssessmentId: ASSESSMENT_ID,
      notes: 'Indicador positivo de ideación suicida. Requiere evaluación clínica inmediata del riesgo.',
    });
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('does not create a suicide-risk alert when PHQ-9 item 9 is zero', async () => {
    req.body = payload(0);

    await createAssessment(req, res);

    expect(Alert.findOne).not.toHaveBeenCalled();
    expect(Alert.create).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('reuses an unresolved alert instead of creating a duplicate', async () => {
    Alert.findOne.mockResolvedValue({ _id: '507f1f77bcf86cd799439016' });

    await createAssessment(req, res);

    expect(Alert.create).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
  });
});
