const cat = (label, items) => ({type: 'category', label, collapsed: false, items});

export default {
  manual: [
    'index',
    cat('Getting started', [
      'getting-started',
      'concepts',
      'settings',
      'command-palette',
    ]),
    cat('Guides', [
      cat('Model', [
        'guides/model/labels',
        'guides/model/activities',
        'guides/model/resources',
        'guides/model/timeslots',
      ]),
      cat('Constraints', [
        'guides/constraints/creating-constraint',
        'guides/constraints/constraint-language',
        'guides/constraints/constraint-examples',
      ]),
      cat('Schedules', [
        'guides/schedules/creating-schedule',
        'guides/schedules/running-solver',
      ]),
    ]),
    'troubleshooting',
  ],
};
