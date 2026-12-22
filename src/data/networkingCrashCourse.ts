import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=bEFAFHIahXk'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const networkingCrashCourseSeed: CourseSeed = {
  id: 'networking-crash-course',
  title: 'Networking in 25 Minutes',
  provider: 'Vishakha Sadhwani',
  sourceUrl: VIDEO,
  level: 'Beginner',
  accent: 'cyan',
  summary:
    'A 25-minute crash course in five pillars: core networking fundamentals, network infrastructure, cloud networking, containers and distributed systems, then security and performance. One lesson with a check per video chapter.',
  tags: ['Networking', 'TCP/IP', 'Subnetting', 'Cloud networking', 'Kubernetes networking'],
  weeks: [
    {
      title: 'Networking crash course',
      theme: 'One 25-minute video, one check per chapter.',
      goal:
        'Walk through the five pillars of networking and explain how each layer, device and cloud component fits together.',
      days: [
        {
          skill: 'Crash course',
          title: 'Networking in five pillars',
          summary:
            'Watch the complete video in one sitting, one check per chapter, then use the chapter links to revisit any pillar.',
          tasks: [
            task(
              'Intro',
              1,
              'Watch 0:00–1:26. Meet the five pillars: core fundamentals, network infrastructure, cloud networking, containers and distributed systems, then security and performance.',
              [link('Intro', at(0), 'video')],
            ),
            task(
              'Pillar 1 · Core fundamentals',
              9,
              'Watch 1:26–10:15. IP addressing (IPv4 vs IPv6), subnetting and CIDR, ports and protocols, the OSI and TCP/IP models and the SSL/TLS handshake.',
              [link('Pillar 1 · Core fundamentals', at(86), 'video')],
              'No need to calculate CIDR ranges in your head; the video recommends subnet calculators and cloud validation tools.',
            ),
            task(
              'Pillar 2 · Network infrastructure',
              4,
              'Watch 10:15–14:20. Routers, hubs and switches, VLANs, NAT, VPN, load balancers, firewalls and the DNS resolution hierarchy.',
              [link('Pillar 2 · Network infrastructure', at(615), 'video')],
            ),
            task(
              'Pillar 3 · Cloud networking',
              3,
              'Watch 14:20–16:50. VPCs, public and private subnets, route tables, internet and NAT gateways, CDNs and web application firewalls.',
              [link('Pillar 3 · Cloud networking', at(860), 'video')],
            ),
            task(
              'Pillar 4 · Containers and distributed systems',
              4,
              'Watch 16:50–21:04. Docker network modes, Kubernetes pod and service networking, CNI plugins, CoreDNS, service discovery and service meshes.',
              [link('Pillar 4 · Containers and distributed systems', at(1010), 'video')],
            ),
            task(
              'Pillar 5 · Security and performance',
              4,
              'Watch 21:04–25:08. TLS encryption in transit, IDS/IPS, zero trust, monitoring and distributed tracing, bandwidth and latency for AI workloads, and software-defined networking.',
              [link('Pillar 5 · Security and performance', at(1264), 'video')],
            ),
            task(
              'Outro',
              1,
              'Watch 25:08–25:47. Review the diagrams and component comparisons, then keep the video as a reference for debugging.',
              [link('Outro', at(1508), 'video')],
            ),
          ],
        },
      ],
    },
  ],
}

export const networkingCrashCourse = buildCourse(networkingCrashCourseSeed)
