const issuesContainer = document.querySelector('.issues-list')
// console.log('amogus')

const parseDate = (rawDate) => {
  const date = new Date(rawDate)

  const readableDate = date.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })

  return readableDate
}

const addComments = async (comment) => {
  const readableDate = parseDate(comment.created_at)

  return `          
          <div class="comment-card">
            <h3><span class='author'>${comment.author.name}</span> <span class="comment-date">on ${readableDate}</span></h3>
            <p>${comment.body}</p>
          </div>`
}

const fetchComments = async (iid) => {
  console.log(`iid of ${iid}`)
  const res = await fetch(`https://cscloud9-89.lnu.se/express/issues/${iid}/comments`)
  return res.json()
}

const addIssue = async (issue) => {
  let commentContainer = ''
  const comments = await fetchComments(issue.iid)
  // const comments = await commentRe
  console.log(comments)

  if (comments === null || comments.length === 0) {
    commentContainer += '<p class="no-comments">No comments or activities found :(</p>'
  } else {
    await comments.forEach(comment => addComments(comment).then(text => commentContainer += text))
  }
  // commentContainer += '/div'
  console.log(issue.assignees)
  const isAssignee = issue.assignees.length !== 0

  let assignees = ''

  isAssignee ? issue.assignees.forEach(assignee => { assignees += assignee.name + ' ' }) : assignees = 'Nobody'

  const readCreatedDate = parseDate(issue.created_at)
  const readUpdatedDate = parseDate(issue.updated_at)

  return `
    <div class="issues-container">
      <div class="issue-box">
        <div class="issue-header">
          <h2>${issue.title} <span class="issue-id">${issue.iid}</span></h2>
            <div class="issue-data">
            <p>Created on ${readCreatedDate} by <span class="author">${issue.author.name}</span><br>Last Updated on ${readUpdatedDate}<br>Assigned to: <span class="${isAssignee ? 'green' : 'red'}">${assignees}</span><br>State:<span class="${issue.state === 'opened' ? 'green' : 'red'} state">${issue.state}</span><br>Project ID: ${issue.project_id}</p>
          </div>
        </div>
        <div class="issue-body">
          <p>${issue.description}</p>
        </div>
        <div class="issue-comments-title">
          <h2>Comments & Activity</h2>
        </div>
        <div class="issue-comments-container">${commentContainer}</div>
      </div>
    </div>
    `
}

const fetchIssues = async () => {
  issuesContainer.innerHTML = ''
  console.log('executing')

  const res = await fetch('https://cscloud9-89.lnu.se/express/issues')
  console.log(res)
  const issues = await res.json()

  await issues.forEach(issue => addIssue(issue).then(text => issuesContainer.innerHTML += text))
  // })})
}

const timeoutFetch = () => { setTimeout(() => { fetchIssues() }, 3000) }
timeoutFetch()

document.querySelector('.refresh-button').addEventListener('click', () => {
  issuesContainer.innerHTML = '<p class="msg">Reloading list...</p>'
  timeoutFetch()
  // fetchIssues()
})
