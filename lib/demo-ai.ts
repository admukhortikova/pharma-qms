const notice = 'Демонстрационный пример: внешняя модель не вызывалась. Не использовать для реальной GMP-оценки.';

export function demoResponse(action: string) {
  switch (action) {
    case 'classify':
      return {
        mode: 'demo', notice,
        classification: {
          severity: 'Не оценено',
          confidence: 0,
          gmp_category: 'Демонстрационный режим',
          risk_factors: ['Профессиональная оценка рисков в деморежиме не выполняется'],
          regulatory_refs: [],
          justification: notice,
          recommended_actions: ['Пример: передать запись ответственному специалисту QA'],
          impact_assessment: {
            patient_safety: 'Not assessed',
            product_quality: 'Not assessed',
            regulatory_compliance: 'Not assessed',
          },
        },
      };
    case 'generate_capa':
      return {
        mode: 'demo', notice,
        capa: {
          capa_tasks: [{
            id: 'demo-capa-1',
            title: 'Демо: документировать причину',
            description: 'Учебный пример оформления записи о возможной причине.',
            type: 'Corrective', assigned_to: 'QA (демо)',
            due_days: 14, status: 'Open',
            effectiveness_metric: 'Демо: запись просмотрена специалистом',
            effectiveness_check_date_days: 30, priority: 'Low',
          }],
          effectiveness_review: 'Демо: оценка эффективности не проводилась.',
          recurrence_prevention: 'Демо: мероприятия не являются рекомендациями для производства.',
          estimated_completion_days: 14,
        },
      };
    case 'generate_investigation':
      return {
        mode: 'demo', notice,
        investigation_plan: {
          investigation_steps: [{
            step: 1, title: 'Демо: собрать исходные данные',
            description: 'Учебный пример этапа расследования без GMP-оценки.',
            responsible: 'QA (демо)', duration_days: 3,
            deliverable: 'Демо: черновик исходных данных',
          }],
          data_to_collect: ['Демо: журнал событий'],
          people_to_interview: [],
          documents_to_review: [],
          hypothesis_list: [{
            hypothesis: 'Демо: причины не установлены',
            probability: 'Low',
            evidence_needed: 'Проверка исходных данных специалистом',
          }],
          total_duration_days: 3,
          regulatory_requirements: 'Не оценивались',
        },
      };
    default:
      throw new Error('Unsupported demonstration action');
  }
}
