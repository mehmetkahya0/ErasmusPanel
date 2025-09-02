async function scrapeErasmusProjects() {
    const corsProxy = 'https://thingproxy.freeboard.io/fetch/';
    const url = corsProxy + 'https://yurtdisibileti.com/erasmus-plus/';
    try {
        const response = await fetch(url);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const projects = [];
        const h2Elements = doc.querySelectorAll('h2');
        h2Elements.forEach((elem) => {
            const aTag = elem.querySelector('a');
            if (aTag) {
                const title = aTag.textContent.trim();
                if (title.includes('Erasmus') || title.includes('BM Projesi')) {
                    const link = corsProxy + aTag.href;
                    projects.push({ title, link });
                }
            }
        });
        
        // Fetch dates from individual pages
        const projectDetails = await Promise.all(projects.map(async (project) => {
            try {
                const response = await fetch(project.link);
                const html = await response.text();
                const doc = parser.parseFromString(html, 'text/html');
                const htmlText = doc.documentElement.outerHTML;
                const months = 'Eylül|Ekim|Kasım|Aralık|Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos';
                const dateMatch = htmlText.match(new RegExp(`(\\d+ (${months}) \\d+)|(\\d+ (${months}) [–-] \\d+ (${months}))|(\\d+ [–-] \\d+ (${months}) \\d+)`, 'i'));
                const date = dateMatch ? dateMatch[0] : 'N/A';
                const deadlineMatch = htmlText.match(/Son Başvuru Tarihi:\s*([^<\n]+)/i);
                const deadline = deadlineMatch ? deadlineMatch[1].trim() : 'N/A';
                return { ...project, date, deadline };
            } catch (error) {
                return { ...project, date: 'N/A', deadline: 'N/A' };
            }
        }));
        console.log('Erasmus+ Projects:');
        projectDetails.forEach((project, index) => {
            console.log(`${index + 1}. ${project.title}`);
            console.log(`   Link: ${project.link}`);
            console.log(`   Date: ${project.date}`);
            console.log();
        });

        // Display projects on HTML
        const projectList = document.getElementById('project-list');
        projectDetails.forEach((project) => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${project.title}</strong>
                            <a href="${project.link.replace(corsProxy, '')}" target="_blank">🔗 Link</a>
                            <p>📅 Date: ${project.date}</p>
                            <p>⏰ Deadline: ${project.deadline}</p>`;
            projectList.appendChild(li);
        });
    } catch (error) {
        console.error('Failed to retrieve the webpage:', error.message);
    }
}

scrapeErasmusProjects();
