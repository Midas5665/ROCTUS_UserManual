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
        'guides/model/relations',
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
    {
      type: 'html',
      defaultStyle: true,
      value: `
        <div class="foxy-sidebar">
          <button type="button" class="button button--sm button--outline button--primary foxy-trigger">Feeling Foxy?</button>
        </div>`,
    },
  ],
};
